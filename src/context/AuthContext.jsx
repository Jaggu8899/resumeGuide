import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Force a default Guest session for all users
    const demoUser = {
      id: 'guest-' + Date.now(),
      name: 'Guest User',
      email: 'guest@resumeguide.com',
      usage: { uploads: 0, ats: 0, downloads: 0 },
      isSubscribed: true, // Grant Pro access to everyone by default
      plan: 'Pro Elite'
    };
    
    setUser(demoUser);
    localStorage.setItem('resume_guide_user', JSON.stringify(demoUser));
    setLoading(false);
  }, []);

  const login = async () => {};
  const signup = async () => {};

  const incrementUsage = (type) => {
    if (!user) return;
    if (user.isSubscribed) return;

    const updatedUser = {
      ...user,
      usage: {
        ...user.usage,
        [type]: (user.usage[type] || 0) + 1
      }
    };

    setUser(updatedUser);
    localStorage.setItem('resume_guide_user', JSON.stringify(updatedUser));

    // Update in users list too
    const users = JSON.parse(localStorage.getItem('resume_guide_users') || '[]');
    const userIndex = users.findIndex(u => u.email === user.email);
    if (userIndex !== -1) {
      users[userIndex] = updatedUser;
      localStorage.setItem('resume_guide_users', JSON.stringify(users));
    }
  };

  const subscribe = (plan) => {
    if (!user) return;
    const updatedUser = {
      ...user,
      isSubscribed: true,
      plan: plan
    };
    setUser(updatedUser);
    localStorage.setItem('resume_guide_user', JSON.stringify(updatedUser));

    const users = JSON.parse(localStorage.getItem('resume_guide_users') || '[]');
    const userIndex = users.findIndex(u => u.email === user.email);
    if (userIndex !== -1) {
      users[userIndex] = updatedUser;
      localStorage.setItem('resume_guide_users', JSON.stringify(users));
    }
  };

  const logout = () => {};

  return (
    <AuthContext.Provider value={{ 
      user, 
      isAuthenticated: true, 
      signup, 
      login, 
      logout, 
      loading,
      incrementUsage,
      subscribe
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
