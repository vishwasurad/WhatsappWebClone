import { useState, useEffect, useRef } from 'react';
import { FiSend, FiPhone, FiVideo, FiMoreVertical, FiCheck } from 'react-icons/fi';
import { BsCheckAll } from 'react-icons/bs';
import { sendMessage } from '../services/api';
import { joinConversation, sendMessageSocket, onNewMessage, onStatusUpdate, offNewMessage, offStatusUpdate } from '../services/socket';
import { format } from 'date-fns';

const ChatWindow = ({ selectedChat, messages, onNewMessage }) => {
  const [newMessage, setNewMessage] = useState('');
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (selectedChat) {
      joinConversation(selectedChat._id);
    }

    // Listen for real-time messages
    onNewMessage((message) => {
      onNewMessage(message);
    });

    onStatusUpdate((statusData) => {
      // Handle status updates
      console.log('Status update:', statusData);
    });

    return () => {
      offNewMessage();
      offStatusUpdate();
    };
  }, [selectedChat, onNewMessage]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    
    if (!newMessage.trim() || !selectedChat || sending) return;

    setSending(true);
    
    try {
      const messageData = {
        wa_id: selectedChat._id,
        text: newMessage.trim(),
        profile_name: selectedChat.profile_name
      };

      const sentMessage = await sendMessage(messageData);
      
      // Emit to socket for real-time updates
      sendMessageSocket(sentMessage);
      
      // Add message to local state
      onNewMessage(sentMessage);
      
      setNewMessage('');
    } catch (error) {
      console.error('Error sending message:', error);
      alert('Failed to send message. Please try again.');
    } finally {
      setSending(false);
    }
  };

  const formatMessageTime = (timestamp) => {
    const date = new Date(parseInt(timestamp) * 1000);
    return format(date, 'HH:mm');
  };

  const getStatusIcon = (status, isOutgoing) => {
    if (!isOutgoing) return null;
    
    switch (status) {
      case 'sent':
        return <FiCheck className="w-4 h-4 text-gray-400" />;
      case 'delivered':
        return <BsCheckAll className="w-4 h-4 text-gray-400" />;
      case 'read':
        return <BsCheckAll className="w-4 h-4 text-blue-500" />;
      default:
        return <FiCheck className="w-4 h-4 text-gray-400" />;
    }
  };

  if (!selectedChat) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
            <span className="text-4xl text-gray-400">💬</span>
          </div>
          <h2 className="text-xl font-semibold text-gray-600 mb-2">
            WhatsApp Web
          </h2>
          <p className="text-gray-500">
            Select a chat to start messaging
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col">
      {/* Chat Header */}
      <div className="bg-gray-100 p-4 border-b flex items-center justify-between">
        <div className="flex items-center">
          <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center mr-3">
            <span className="text-white font-semibold">
              {selectedChat.profile_name?.charAt(0)?.toUpperCase() || 'U'}
            </span>
          </div>
          <div>
            <h2 className="font-semibold text-gray-900">
              {selectedChat.profile_name || `+${selectedChat._id}`}
            </h2>
            <p className="text-sm text-gray-500">+{selectedChat._id}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <FiVideo className="w-5 h-5 text-gray-600 cursor-pointer hover:text-gray-800" />
          <FiPhone className="w-5 h-5 text-gray-600 cursor-pointer hover:text-gray-800" />
          <FiMoreVertical className="w-5 h-5 text-gray-600 cursor-pointer hover:text-gray-800" />
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 bg-gray-50" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23f0f0f0' fill-opacity='0.1'%3E%3Cpath d='M0 0h20v20H0V0zm10 17a7 7 0 1 1 0-14 7 7 0 0 1 0 14zm20 0a7 7 0 1 1 0-14 7 7 0 0 1 0 14zM10 37a7 7 0 1 1 0-14 7 7 0 0 1 0 14zm10-17h20v20H20V20zm10 17a7 7 0 1 1 0-14 7 7 0 0 1 0 14z'/%3E%3C/g%3E%3C/svg%3E")`
      }}>
        {messages.length === 0 ? (
          <div className="text-center text-gray-500 mt-8">
            No messages yet. Start the conversation!
          </div>
        ) : (
          messages.map((message) => (
            <div
              key={message._id}
              className={`flex mb-4 ${message.is_outgoing ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg shadow ${
                  message.is_outgoing
                    ? 'bg-green-500 text-white'
                    : 'bg-white text-gray-800'
                }`}
              >
                <p className="break-words">{message.text}</p>
                <div className={`flex items-center justify-end mt-1 space-x-1 ${
                  message.is_outgoing ? 'text-green-100' : 'text-gray-500'
                }`}>
                  <span className="text-xs">
                    {formatMessageTime(message.timestamp)}
                  </span>
                  {getStatusIcon(message.status, message.is_outgoing)}
                </div>
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <div className="bg-gray-100 p-4">
        <form onSubmit={handleSendMessage} className="flex items-center space-x-2">
          <div className="flex-1 relative">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type a message"
              className="w-full px-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 pr-12"
              disabled={sending}
            />
          </div>
          <button
            type="submit"
            disabled={!newMessage.trim() || sending}
            className={`p-3 rounded-full transition-colors ${
              newMessage.trim() && !sending
                ? 'bg-green-500 hover:bg-green-600 text-white'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {sending ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <FiSend className="w-5 h-5" />
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatWindow;
