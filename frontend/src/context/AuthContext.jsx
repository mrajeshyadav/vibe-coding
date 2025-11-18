import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in on mount
    const storedUser = localStorage.getItem('abhibus_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const signUp = (userData) => {
    // Check if user already exists
    const users = JSON.parse(localStorage.getItem('abhibus_users') || '[]');
    const existingUser = users.find(u => u.email === userData.email);
    
    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    // Create new user
    const newUser = {
      id: Date.now().toString(),
      name: userData.name,
      email: userData.email,
      phone: userData.phone,
      createdAt: new Date().toISOString()
    };

    // Store password separately (in real app, this would be hashed on backend)
    const userWithPassword = {
      ...newUser,
      password: userData.password
    };

    users.push(userWithPassword);
    localStorage.setItem('abhibus_users', JSON.stringify(users));
    localStorage.setItem('abhibus_user', JSON.stringify(newUser));
    
    setUser(newUser);
    return newUser;
  };

  const signIn = (email, password) => {
    const users = JSON.parse(localStorage.getItem('abhibus_users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (!user) {
      throw new Error('Invalid email or password');
    }

    const { password: _, ...userWithoutPassword } = user;
    localStorage.setItem('abhibus_user', JSON.stringify(userWithoutPassword));
    setUser(userWithoutPassword);
    return userWithoutPassword;
  };

  const signOut = () => {
    localStorage.removeItem('abhibus_user');
    setUser(null);
  };

  const updateProfile = (updates) => {
    const updatedUser = { ...user, ...updates };
    
    // Update in users list
    const users = JSON.parse(localStorage.getItem('abhibus_users') || '[]');
    const userIndex = users.findIndex(u => u.id === user.id);
    if (userIndex !== -1) {
      users[userIndex] = { ...users[userIndex], ...updates };
      localStorage.setItem('abhibus_users', JSON.stringify(users));
    }
    
    localStorage.setItem('abhibus_user', JSON.stringify(updatedUser));
    setUser(updatedUser);
  };

  const getUserBookings = () => {
    if (!user) return [];
    const allBookings = JSON.parse(localStorage.getItem('user_bookings') || '[]');
    return allBookings.filter(booking => booking.userId === user.id);
  };

  const saveBooking = (bookingData) => {
    if (!user) return;
    
    const booking = {
      ...bookingData,
      userId: user.id,
      userEmail: user.email,
      userName: user.name
    };
    
    const allBookings = JSON.parse(localStorage.getItem('user_bookings') || '[]');
    allBookings.push(booking);
    localStorage.setItem('user_bookings', JSON.stringify(allBookings));
  };

  const value = {
    user,
    loading,
    signUp,
    signIn,
    signOut,
    updateProfile,
    getUserBookings,
    saveBooking
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};