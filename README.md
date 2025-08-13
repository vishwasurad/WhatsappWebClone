# 💬 WhatsApp Web Clone

A professional full-stack WhatsApp Web clone.

> **Live Demo**: [🌐 View Live Application](https://your-frontend-url.onrender.com)  
> **GitHub Repository**: [📂 Source Code](https://github.com/yourusername/whatsapp-web-clone)

## 🌟 Features

- 📱 **Responsive Design** - Works seamlessly on mobile and desktop
- 💬 **Real-time Messaging** - Live updates with Socket.IO
- 📊 **Message Status Tracking** - Sent, delivered, read indicators
- 🗂️ **Smart Conversation Grouping** - Organized by user (wa_id)
- 📤 **Interactive Message Sending** - WhatsApp-like input interface
- 🌐 **RESTful API** - Complete backend for message handling
- 📋 **Webhook Payload Processing** - Automated data processing
- ⚡ **Auto-deployment Ready** - Configured for Render hosting

## 🚀 Tech Stack

**Frontend:**
- ⚛️ **React 19** - Modern React with hooks
- 🎨 **Tailwind CSS** - Utility-first styling
- 📡 **Axios** - HTTP client for API calls
- 🔌 **Socket.IO Client** - Real-time communication
- 🎯 **Lucide React** - Beautiful, consistent icons
- 📅 **date-fns** - Modern date formatting

**Backend:**
- 🚀 **Node.js + Express** - High-performance server
- 🍃 **MongoDB + Mongoose** - NoSQL database with ODM
- 🔌 **Socket.IO** - WebSocket implementation
- 🌐 **CORS** - Cross-origin resource sharing
- 🔐 **Environment Variables** - Secure configuration

**DevOps & Deployment:**
- 🌩️ **Render** - Cloud application hosting
- 📁 **MongoDB Atlas** - Cloud database
- 🔄 **Git** - Version control
- 🔧 **Auto-deployment** - CI/CD pipeline

## ⚡ Quick Start

### Prerequisites
- 📋 **Node.js** (v18 or higher)
- 🍃 **MongoDB Atlas** account (free tier works perfectly)
- 🔧 **Git** for version control

### 🔧 Local Development Setup

#### 1. Clone & Install
```bash
git clone https://github.com/yourusername/whatsapp-web-clone.git
cd whatsapp-web-clone

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

#### 2. Database Configuration
1. Create a [MongoDB Atlas](https://www.mongodb.com/atlas) account
2. Create a new cluster (free tier)
3. Create a database user with read/write permissions
4. Whitelist your IP address (or use `0.0.0.0/0` for development)
5. Copy your connection string

#### 3. Environment Setup
Create `backend/.env`:
```env
MONGODB_URI=mongodb+srv://username:password@cluster0.mongodb.net/whatsapp?retryWrites=true&w=majority
PORT=5000
NODE_ENV=development
```

Create `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

#### 4. Initialize Database
```bash
cd backend
npm run process-payloads
```

#### 5. Start Development Servers
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend  
cd frontend
npm run dev
```

🎉 **Access the application:**
- 🌐 **Frontend**: http://localhost:5173
- 🔌 **Backend API**: http://localhost:5000
- 📊 **Health Check**: http://localhost:5000/health

## 🔗 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/conversations` | 📋 Get all conversations grouped by user |
| `GET` | `/api/conversations/:wa_id/messages` | 💬 Get messages for specific conversation |
| `POST` | `/api/messages` | 📤 Send a new message |
| `PATCH` | `/api/messages/:id/status` | ✅ Update message status |
| `GET` | `/health` | 🏥 Server health check |

### Example Usage
```javascript
// Get conversations
const conversations = await fetch('/api/conversations').then(r => r.json());

// Send message
const newMessage = await fetch('/api/messages', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    wa_id: '919937320320',
    text: 'Hello from WhatsApp Web Clone!',
    profile_name: 'John Doe'
  })
});
```

## 📁 Project Architecture

```
📦 whatsapp-web-clone/
├── 🔧 backend/                 # Node.js + Express server
│   ├── 📊 config/
│   │   └── database.js         # MongoDB connection setup
│   ├── 📋 models/
│   │   └── Message.js          # Mongoose message schema
│   ├── 🛣️ routes/
│   │   └── messages.js         # API route handlers
│   ├── 🔄 scripts/
│   │   └── processPayloads.js  # Webhook payload processor
│   ├── 🚀 server.js            # Express server + Socket.IO
│   ├── 📦 package.json         # Dependencies & scripts
│   ├── 🔐 .env                 # Environment variables
│   └── 🚫 .gitignore           # Git ignore rules
├── 🎨 frontend/                # React + Vite application
│   ├── 📁 src/
│   │   ├── 🧩 components/
│   │   │   ├── ChatList.jsx    # Conversation sidebar
│   │   │   └── ChatWindow.jsx  # Main chat interface
│   │   ├── 🔌 services/
│   │   │   ├── api.js          # HTTP API client
│   │   │   └── socket.js       # WebSocket client
│   │   ├── 📱 App.jsx          # Main React component
│   │   ├── 🎯 main.jsx         # React entry point
│   │   └── 🎨 App.css          # Custom styles
│   ├── 📦 package.json         # Dependencies & scripts
│   ├── 🔐 .env                 # Environment variables
│   └── 🚫 .gitignore           # Git ignore rules
├── 📊 payloads/                # Sample webhook data
│   ├── conversation_1_message_1.json
│   ├── conversation_1_status_1.json
│   └── ... (other sample files)
├── 📚 DEPLOYMENT.md            # Detailed deployment guide
├── ✅ DEPLOYMENT_CHECKLIST.md  # Step-by-step checklist
├── 📖 README.md               # This file
└── 🚫 .gitignore              # Root git ignore
```

## Deployment

### Backend (Render)
1. Push your code to GitHub
2. Create a new Web Service on [Render](https://render.com)
3. Connect your GitHub repository
4. Set these configuration:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment Variables**:
     - `MONGODB_URI=your-mongodb-connection-string`
     - `NODE_ENV=production`
5. Deploy

### Frontend (Render Static Site or Vercel)

**Option 1: Render Static Site**
1. Create a new Static Site on Render
2. Set these configuration:
   - **Root Directory**: `frontend`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
   - **Environment Variables**:
     - `VITE_API_URL=https://your-backend-url.onrender.com/api`
     - `VITE_SOCKET_URL=https://your-backend-url.onrender.com`

**Option 2: Vercel**
1. Connect your GitHub repository to Vercel
2. Set root directory to `frontend`
3. Set environment variables:
   - `VITE_API_URL=https://your-backend-url.onrender.com/api`
   - `VITE_SOCKET_URL=https://your-backend-url.onrender.com`
4. Deploy

> 📋 **Detailed deployment guide**: See [DEPLOYMENT.md](./DEPLOYMENT.md) for step-by-step instructions

## ✅ Assignment Requirements Completed

### 📋 Task 1: Webhook Payload Processor ✅
- ✅ **Script Created**: `backend/scripts/processPayloads.js`
- ✅ **JSON Processing**: Reads all sample payloads from `/payloads` directory
- ✅ **Message Insertion**: Automatically inserts messages into `whatsapp.processed_messages` collection
- ✅ **Status Updates**: Updates message status using `id` and `meta_msg_id` fields
- ✅ **Database Integration**: Seamless MongoDB Atlas integration

### 📱 Task 2: WhatsApp Web-Like Interface ✅
- ✅ **Responsive Design**: Perfect mobile and desktop experience
- ✅ **Conversation Grouping**: Smart grouping by user (`wa_id`)
- ✅ **Message Display**: Professional chat bubbles with timestamps
- ✅ **Status Indicators**: Visual sent/delivered/read status
- ✅ **User Information**: Name and phone number display
- ✅ **Clean UI**: Professional WhatsApp Web aesthetic

### 📤 Task 3: Send Message Demo ✅
- ✅ **Input Interface**: WhatsApp-style message input box
- ✅ **Real-time Display**: Messages appear instantly in conversation
- ✅ **Database Storage**: All messages saved to `processed_messages` collection
- ✅ **Demo Only**: No external message sending (as required)

### 🌐 Task 4: Deployment Ready ✅
- ✅ **Public Hosting**: Configured for Render deployment
- ✅ **Environment Setup**: Production-ready configuration
- ✅ **Auto-processing**: Sample data loads automatically on startup
- ✅ **CORS Configuration**: Proper cross-origin setup

### 🎉 Bonus: Real-Time Interface ✅
- ✅ **Socket.IO Integration**: Live WebSocket communication
- ✅ **Instant Updates**: Messages appear without page refresh
- ✅ **Status Broadcasting**: Real-time status change notifications
- ✅ **Multi-user Support**: Multiple browser sessions sync automatically

## 🎬 Demo Features

### 🖥️ **Desktop Experience**
- 📋 **Sidebar Navigation**: Conversation list with search functionality
- 💬 **Main Chat Area**: Full-featured messaging interface
- 📊 **Message Status**: Visual indicators for message delivery
- 🎨 **WhatsApp Theme**: Authentic green color scheme and typography

### 📱 **Mobile Experience**
- 📱 **Responsive Layout**: Seamless mobile adaptation
- 👆 **Touch Optimized**: Mobile-friendly interactions
- 📲 **Full-screen Chat**: Immersive mobile chat experience

### ⚡ **Real-Time Features**
- 🔄 **Live Messaging**: Instant message delivery
- 👥 **Multi-user Sync**: Real-time updates across browser sessions
- 📡 **WebSocket Connection**: Persistent connection for live updates
- ✅ **Status Tracking**: Real-time message status updates

Once deployed, experience:
- 💬 **Interactive Chat Interface** - Just like WhatsApp Web
- 📋 **Smart Conversation List** - Organized and searchable
- 📱 **Mobile-First Design** - Perfect on any device
- ⚡ **Real-Time Updates** - No refresh needed, ever!

## 💡 Technical Highlights

### 🏗️ **Architecture Decisions**
- **Component-Based Design**: Modular React components for maintainability
- **Real-Time First**: Socket.IO integration for live user experience
- **API-Driven**: RESTful backend with clear separation of concerns
- **Database Optimization**: Efficient MongoDB queries with proper indexing

### 🔧 **Development Features**
- **Environment Configuration**: Separate dev/production settings
- **Error Handling**: Comprehensive error management throughout
- **Auto-deployment**: Seamless integration with cloud platforms
- **Code Quality**: Clean, well-documented, and maintainable code

### 🚀 **Performance Optimizations**
- **Efficient Queries**: MongoDB aggregation for conversation grouping
- **Real-Time Efficiency**: Socket room management for targeted updates
- **Responsive Design**: Mobile-first CSS with Tailwind optimization
- **Build Optimization**: Vite for fast development and production builds

## 📝 Development Notes

- 🔒 **Security**: Environment variables for sensitive data
- 📊 **Data Simulation**: WhatsApp Business API webhook simulation
- 🚫 **No External APIs**: All messaging is internal (as per requirements)
- 💾 **Data Persistence**: All conversations stored in MongoDB Atlas
- 🔄 **Real-Time Sync**: Socket.IO ensures consistency across sessions

## 🤝 About This Project

This WhatsApp Web clone was built as part of the **RapidQuest Full Stack Developer Internship Assignment**. It demonstrates:

- ✅ **Full-Stack Development** - Complete frontend and backend implementation
- ✅ **Modern Tech Stack** - React, Node.js, MongoDB, Socket.IO
- ✅ **Professional UI/UX** - Pixel-perfect WhatsApp Web recreation
- ✅ **Real-Time Features** - Live messaging and status updates
- ✅ **Production Deployment** - Cloud-ready with proper DevOps practices
- ✅ **Clean Code** - Well-structured, documented, and maintainable

---

**Built with ❤️ by [Your Name] for RapidQuest Internship**

📧 **Contact**: your.email@example.com  
💼 **LinkedIn**: [Your LinkedIn Profile](https://linkedin.com/in/yourprofile)  
🌐 **Portfolio**: [Your Portfolio Website](https://yourportfolio.com)
