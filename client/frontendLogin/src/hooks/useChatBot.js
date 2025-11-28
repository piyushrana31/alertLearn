// src/hooks/useChatBot.js
import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const useChatBot = (userContext = {}) => {
  const location = useLocation();
  const [chatContext, setChatContext] = useState({
    currentPage: 'dashboard',
    ...userContext
  });

  useEffect(() => {
    // Update context based on current route
    const page = location.pathname.split('/').pop() || 'dashboard';
    setChatContext(prev => ({
      ...prev,
      currentPage: page
    }));
  }, [location.pathname]);

  return chatContext;
};
