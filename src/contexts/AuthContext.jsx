
import React, { createContext, useState, useContext, useEffect } from 'react';
import { toast } from "sonner";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check local storage for saved user data on component mount
    const savedUser = localStorage.getItem('tendoraUser');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  // For demo purposes, we're using a simple login/logout flow with localStorage
  const login = (email, password) => {
    // Mock user data for demo
    const users = [
      { id: 1, name: 'John Doe', email: 'user@example.com', password: 'password', age: 28, gender: 'Male' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com', password: 'password', age: 24, gender: 'Female' }
    ];

    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
      const { password, ...userWithoutPassword } = user; // Remove password from user object
      setCurrentUser(userWithoutPassword);
      localStorage.setItem('tendoraUser', JSON.stringify(userWithoutPassword));
      toast.success("Successfully logged in!");
      return true;
    } else {
      toast.error("Invalid email or password");
      return false;
    }
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('tendoraUser');
    toast.success("Successfully logged out");
  };

  const value = {
    currentUser,
    login,
    logout,
    isAuthenticated: !!currentUser
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
