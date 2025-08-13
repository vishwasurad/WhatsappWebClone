import { io } from 'socket.io-client';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

let socket = null;

export const connectSocket = () => {
  socket = io(SOCKET_URL, {
    transports: ['websocket'],
  });

  socket.on('connect', () => {
    console.log('Connected to server');
  });

  socket.on('disconnect', () => {
    console.log('Disconnected from server');
  });

  return socket;
};

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};

export const getSocket = () => socket;

export const joinConversation = (wa_id) => {
  if (socket) {
    socket.emit('join_conversation', wa_id);
  }
};

export const sendMessageSocket = (messageData) => {
  if (socket) {
    socket.emit('send_message', messageData);
  }
};

export const onNewMessage = (callback) => {
  if (socket) {
    socket.on('new_message', callback);
  }
};

export const onStatusUpdate = (callback) => {
  if (socket) {
    socket.on('status_update', callback);
  }
};

export const offNewMessage = () => {
  if (socket) {
    socket.off('new_message');
  }
};

export const offStatusUpdate = () => {
  if (socket) {
    socket.off('status_update');
  }
};
