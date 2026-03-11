import { createContext, useState, useContext, useEffect, useCallback } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Secure Logout: Wipes all sensitive data from memory
  const logout = useCallback(() => {
    setUser(null);
    setIsAuthenticated(false);
    // Clear any non-sensitive session markers
    sessionStorage.clear();
  }, []);

  const login = (userData) => {
    // In a real app, you'd store a JWT here. 
    // For the hackathon, we store the user object in state.
    setUser(userData);
    setIsAuthenticated(true);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook for easy consumption
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};