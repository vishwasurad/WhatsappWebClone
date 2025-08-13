import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import { Server } from 'socket.io';
import dotenv from 'dotenv';
import connectDB from './config/database.js';
import messageRoutes from './routes/messages.js';
import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';
import Message from './models/Message.js';
import { processAllPayloads } from './scripts/processPayloads.js';

dotenv.config();

const app = express();
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: process.env.NODE_ENV === 'production' 
      ? [
          'https://whatsapp-frontend-vishwa.onrender.com',
          'https://your-frontend-domain.vercel.app',
          // Add your actual frontend URLs here after deployment
        ] 
      : ['http://localhost:3000', 'http://localhost:5173'],
    methods: ['GET', 'POST']
  }
});

const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? [
        'https://whatsapp-frontend-vishwa.onrender.com',
        'https://your-frontend-domain.vercel.app',
        // Add your actual frontend URLs here after deployment
      ] 
    : ['http://localhost:3000', 'http://localhost:5173'],
  credentials: true
}));
app.use(express.json());

// Connect to MongoDB
connectDB();

// Process payloads on startup (production only)
if (process.env.NODE_ENV === 'production') {
  setTimeout(async () => {
    try {
      // Check if messages already exist to avoid duplicate processing
      const messageCount = await Message.countDocuments();
      
      if (messageCount === 0) {
        console.log('🔄 No messages found. Processing sample payloads...');
        await processAllPayloads();
        console.log('✅ Sample payloads processed successfully on startup!');
      } else {
        console.log(`ℹ️ Database already has ${messageCount} messages. Skipping payload processing.`);
      }
    } catch (error) {
      console.log('⚠️ Payloads already processed or error:', error.message);
      // Don't crash the server if there's an error
    }
  }, 5000); // Wait 5 seconds for DB connection to be established
}

// Routes
app.use('/api', messageRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV,
    database: 'Connected'
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({ 
    message: 'WhatsApp Web Clone Backend API',
    version: '1.0.0',
    endpoints: {
      health: '/health',
      conversations: '/api/conversations',
      messages: '/api/conversations/:wa_id/messages'
    }
  });
});

// Socket.IO for real-time updates
io.on('connection', (socket) => {
  console.log('👤 User connected:', socket.id);

  socket.on('join_conversation', (wa_id) => {
    socket.join(`conversation_${wa_id}`);
    console.log(`🔗 User ${socket.id} joined conversation ${wa_id}`);
  });

  socket.on('send_message', async (messageData) => {
    try {
      // Broadcast the message to all users in the conversation
      io.to(`conversation_${messageData.wa_id}`).emit('new_message', messageData);
      console.log('📤 Message broadcasted:', messageData.id);
    } catch (error) {
      console.error('❌ Error broadcasting message:', error);
    }
  });

  socket.on('message_status_update', (statusData) => {
    // Broadcast status update to all users in the conversation
    io.to(`conversation_${statusData.wa_id}`).emit('status_update', statusData);
    console.log('📊 Status update broadcasted for:', statusData.messageId);
  });

  socket.on('disconnect', () => {
    console.log('👤 User disconnected:', socket.id);
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('❌ Server Error:', err.stack);
  res.status(500).json({ 
    error: 'Something went wrong!',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ 
    error: 'Route not found',
    availableRoutes: ['/health', '/api/conversations', '/api/messages']
  });
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('🛑 SIGTERM received, shutting down gracefully...');
  server.close(() => {
    console.log('✅ Server closed successfully');
    process.exit(0);
  });
});

server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV}`);
  console.log(`📍 Health check: http://localhost:${PORT}/health`);
});