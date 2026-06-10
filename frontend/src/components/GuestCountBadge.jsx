import { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import { fetchGuestCount } from '../services/api';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

export default function GuestCountBadge({ eventId }) {
  const [count, setCount] = useState({ guests: 0, total: 0 });
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    fetchGuestCount(eventId).then(setCount).catch(console.error);

    const socket = io(SOCKET_URL, {
      transports: ['websocket', 'polling']
    });
    
    const handleConnect = () => {
      setConnected(true);
      socket.emit('join-event', eventId);
    };
    
    socket.on('connect', handleConnect);
    socket.on('disconnect', () => setConnected(false));
    socket.on('guest-count-update', (data) => {
      if (data.eventId === eventId) setCount(data.count);
    });
    socket.on('connect_error', (err) => {
      console.error('Socket connection error:', err);
      setConnected(false);
    });
    
    if (socket.connected) {
      handleConnect();
    }
    
    return () => {
      socket.off('connect', handleConnect);
      socket.off('guest-count-update');
      socket.disconnect();
    };
  }, [eventId, SOCKET_URL]);

  return (
    <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 text-green-800 rounded-full mb-4">
      <span className={`w-2 h-2 rounded-full ${connected ? 'bg-green-500' : 'bg-yellow-500'}`}></span>
      <span className="font-semibold">{count.total}</span>
      <span>attending</span>
    </div>
  );
}
