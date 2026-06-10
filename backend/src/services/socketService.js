import { Server } from 'socket.io';

let io;

export const initializeSocket = (server) => {
  io = new Server(server, {
    cors: {
      origin: process.env.FRONTEND_URL || "http://localhost:3000",
      methods: ["GET", "POST"]
    }
  });

  io.on('connection', (socket) => {
    socket.on('join-event', (eventId) => {
      socket.join(`event-${eventId}`);
    });
    socket.on('disconnect', () => {});
  });

  return io;
};

export const broadcastGuestCount = (eventId, count) => {
  if (io) {
    io.to(`event-${eventId}`).emit('guest-count-update', { eventId, count });
  }
};

export const getIO = () => io;
