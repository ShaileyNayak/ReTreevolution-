import { io } from 'socket.io-client';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:4000';

let socket = null;

export const initSocket = () => {
  if (!socket) {
    socket = io(SOCKET_URL, {
      autoConnect: true,
      reconnection: true,
    });

    socket.on('connect', () => {
      console.log('🌳 Connected to ReTreevolution WebSocket');
    });

    socket.on('disconnect', () => {
      console.log('❌ Disconnected from ReTreevolution WebSocket');
    });
  }
  return socket;
};

export const getSocket = () => {
  if (!socket) {
    return initSocket();
  }
  return socket;
};

export const subscribeToAlerts = (callback) => {
  const s = getSocket();
  s.on('new_alert', callback);
  return () => {
    s.off('new_alert', callback);
  };
};

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};
