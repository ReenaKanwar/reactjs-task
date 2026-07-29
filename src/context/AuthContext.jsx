import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('auth_user');
    return saved ? JSON.parse(saved) : { name: 'Admin User', email: 'admin@example.com', role: 'Administrator' };
  });

  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    const saved = localStorage.getItem('auth_user');
    return !!saved;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('auth_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('auth_user');
    }
  }, [user]);

  function login(username, password) {
    if (!username || !password) {
      return { success: false, message: 'Username and password are required' };
    }
    const loggedInUser = {
      name: username,
      email: `${username.toLowerCase().replace(/\s+/g, '')}@example.com`,
      role: 'Admin User',
      loginTime: new Date().toLocaleTimeString(),
    };
    setUser(loggedInUser);
    setIsAuthenticated(true);
    return { success: true };
  }

  function logout() {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('auth_user');
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
