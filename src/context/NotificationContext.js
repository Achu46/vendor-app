import React, { createContext, useContext, useEffect, useState } from 'react';
import { SocketContext } from './SocketContext';
import { AuthContext } from './AuthContext';
import { getVendorNotifications } from '../api/notification.service';
import { getVendorBookings } from '../api/booking.service';
import { Alert } from 'react-native';

export const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const { socket, connected } = useContext(SocketContext);
  const { isAuthenticated } = useContext(AuthContext);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [availableJobsCount, setAvailableJobsCount] = useState(0);

  const fetchAvailableJobsCount = async () => {
    try {
      const data = await getVendorBookings();
      setAvailableJobsCount(data.length);
    } catch (err) {
      console.log('FETCH AVAILABLE JOBS ERROR:', err);
    }
  };

  const fetchNotifications = async () => {
    try {
      const data = await getVendorNotifications();
      setNotifications(data);
      const unread = data.filter(n => !n.isRead).length;
      setUnreadCount(unread);
      
      // Also fetch job count here to keep counts in sync
      fetchAvailableJobsCount();
    } catch (err) {
      console.log('FETCH NOTIFICATIONS ERROR:', err);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchNotifications();
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (socket && connected) {
      socket.on('new-booking', (data) => {
        console.log('🔔 New Booking Alert:', data);
        fetchNotifications();
        fetchAvailableJobsCount();
        Alert.alert('New Job Request!', 'You have a new job request nearby.');
      });

      socket.on('status-changed', () => {
        fetchNotifications();
        fetchAvailableJobsCount();
      });

      return () => {
        socket.off('new-booking');
        socket.off('status-changed');
      };
    }
  }, [socket, connected]);

  return (
    <NotificationContext.Provider value={{ 
      notifications, 
      unreadCount, 
      availableJobsCount,
      refreshNotifications: fetchNotifications 
    }}>
      {children}
    </NotificationContext.Provider>
  );
};
