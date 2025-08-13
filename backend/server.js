import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import { Server } from 'socket.io';
import dotenv from 'dotenv';
import connectDB from './config/database.js';
import messageRoutes from './routes/messages.js';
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
      ] 
    : ['http://localhost:3000', 'http://localhost:5173'],
  credentials: true
}));
app.use(express.json());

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
    status: 'Running',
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
      io.to(`conversation_${messageData.wa_id}`).emit('new_message', messageData);
      console.log('📤 Message broadcasted:', messageData.id);
    } catch (error) {
      console.error('❌ Error broadcasting message:', error);
    }
  });

  socket.on('message_status_update', (statusData) => {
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

// Initialize server
const startServer = async () => {
  try {
    // Connect to database
    await connectDB();

    // Process payloads only once in production
    if (process.env.NODE_ENV === 'production') {
      console.log('🔄 Production environment - checking for sample data...');
      
      // Add delay and check if messages exist
      setTimeout(async () => {
        try {
          const messageCount = await Message.countDocuments();
          
          if (messageCount === 0) {
            console.log('📥 No messages found. Processing sample payloads...');
            await processAllPayloads();
            console.log('✅ Sample payloads processed successfully!');
          } else {
            console.log(`ℹ️ Database already has ${messageCount} messages. Skipping payload processing.`);
          }
        } catch (error) {
          console.log('⚠️ Payload processing skipped:', error.message);
        }
      }, 3000); // Reduced to 3 seconds
    }

    // Start server
    server.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(`🌍 Environment: ${process.env.NODE_ENV}`);
      console.log(`📍 Health check: http://localhost:${PORT}/health`);
    });

  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('🛑 SIGTERM received, shutting down gracefully...');
  server.close(() => {
    console.log('✅ Server closed successfully');
    process.exit(0);
  });
});

// Start the server
startServer();
