// context/AppContext.js
import React, { createContext, useContext, useReducer, useEffect } from 'react';

const AppContext = createContext(null);

const initialState = {
  user: {
    id: 'user_001',
    name: 'Roopesh Vishwakarma',
    phone: '+917890123456',
    email: 'roopesh@example.com',
    avatar: 'https://i.pravatar.cc/150?img=3',
  },
  bookings: JSON.parse(localStorage.getItem('vr_bookings') || '[]'),
  notifications: JSON.parse(localStorage.getItem('vr_notifications') || '[]'),
};

const reducer = (state, action) => {
  switch (action.type) {
    case 'ADD_BOOKING': {
      const updated = [...state.bookings, action.payload];
      localStorage.setItem('vr_bookings', JSON.stringify(updated));
      return { ...state, bookings: updated };
    }
    case 'CANCEL_BOOKING': {
      const updated = state.bookings.map((b) =>
        b.bookingId === action.payload ? { ...b, status: 'cancelled' } : b
      );
      localStorage.setItem('vr_bookings', JSON.stringify(updated));
      return { ...state, bookings: updated };
    }
    case 'ADD_NOTIFICATION': {
      const updated = [action.payload, ...state.notifications].slice(0, 20);
      localStorage.setItem('vr_notifications', JSON.stringify(updated));
      return { ...state, notifications: updated };
    }
    case 'MARK_NOTIFICATIONS_READ': {
      const updated = state.notifications.map((n) => ({ ...n, read: true }));
      localStorage.setItem('vr_notifications', JSON.stringify(updated));
      return { ...state, notifications: updated };
    }
    case 'UPDATE_USER':
      return { ...state, user: { ...state.user, ...action.payload } };
    default:
      return state;
  }
};

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const addBooking = (booking) => {
    dispatch({ type: 'ADD_BOOKING', payload: booking });
    dispatch({
      type: 'ADD_NOTIFICATION',
      payload: {
        id: Date.now(),
        type: 'booking',
        title: 'Booking Confirmed!',
        message: `Your booking for ${booking.vehicleName} on ${booking.date} is confirmed.`,
        read: false,
        createdAt: new Date().toISOString(),
      },
    });
  };

  const cancelBooking = (bookingId) => {
    dispatch({ type: 'CANCEL_BOOKING', payload: bookingId });
  };

  const markNotificationsRead = () => {
    dispatch({ type: 'MARK_NOTIFICATIONS_READ' });
  };

  const unreadCount = state.notifications.filter((n) => !n.read).length;

  return (
    <AppContext.Provider
      value={{
        user: state.user,
        bookings: state.bookings,
        notifications: state.notifications,
        unreadCount,
        addBooking,
        cancelBooking,
        markNotificationsRead,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};
