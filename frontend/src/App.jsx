import { useState, useEffect } from 'react'
import './App.css'
import ChatList from './components/ChatList'
import ChatWindow from './components/ChatWindow'
import { getConversations, getMessages } from './services/api'
import { connectSocket, disconnectSocket } from './services/socket'

function App() {
  const [conversations, setConversations] = useState([])
  const [selectedChat, setSelectedChat] = useState(null)
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadConversations()
    
    // Connect to Socket.IO
    connectSocket()
    
    return () => {
      disconnectSocket()
    }
  }, [])

  const loadConversations = async () => {
    try {
      console.log('🔄 Loading conversations from:', import.meta.env.VITE_API_URL || 'http://localhost:5000/api')
      const data = await getConversations()
      console.log('✅ Conversations loaded:', data)
      setConversations(data)
    } catch (error) {
      console.error('❌ Error loading conversations:', error)
    } finally {
      setLoading(false)
    }
  }

  const loadMessages = async (wa_id) => {
    try {
      console.log('🔄 Loading messages for:', wa_id)
      const data = await getMessages(wa_id)
      console.log('✅ Messages loaded:', data)
      setMessages(data)
    } catch (error) {
      console.error('❌ Error loading messages:', error)
    }
  }

  const handleChatSelect = (chat) => {
    setSelectedChat(chat)
    loadMessages(chat._id)
  }

  const handleNewMessage = (message) => {
    if (selectedChat && message.wa_id === selectedChat._id) {
      setMessages(prev => [...prev, message])
    }
    // Update conversations list
    loadConversations()
  }

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-full md:w-1/3 lg:w-1/4 border-r border-gray-300 bg-white">
        <ChatList 
          conversations={conversations}
          selectedChat={selectedChat}
          onChatSelect={handleChatSelect}
          loading={loading}
        />
      </div>
      
      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        <ChatWindow 
          selectedChat={selectedChat}
          messages={messages}
          onNewMessage={handleNewMessage}
        />
      </div>
    </div>
  )
}

export default App
