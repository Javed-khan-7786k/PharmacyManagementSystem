import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../utils/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('lifecare_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('lifecare_token');
      if (token) {
        try {
          const res = await api.get('/auth/me');
          setUser(res.data.user);
          localStorage.setItem('lifecare_user', JSON.stringify(res.data.user));
        } catch (err) {
          setUser(null);
          localStorage.removeItem('lifecare_token');
          localStorage.removeItem('lifecare_user');
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    };
    checkAuth();
  }, []);

  const login = async (email, password) => {
    const res = await api.post('/auth/login', { email, password });
    const { token, user: loggedUser } = res.data;
    localStorage.setItem('lifecare_token', token);
    localStorage.setItem('lifecare_user', JSON.stringify(loggedUser));
    setUser(loggedUser);
    const roleTitle = loggedUser.role === 'admin' ? 'Store Admin' : 'Receptionist';
    showToast(`Welcome back, ${loggedUser.name} (${roleTitle})`);
    return loggedUser;
  };

  const logout = () => {
    localStorage.removeItem('lifecare_token');
    localStorage.removeItem('lifecare_user');
    setUser(null);
    showToast('Signed out successfully', 'info');
  };

  return (
    <AuthContext.Provider value={{ user, setUser, loading, login, logout, toast, showToast }}>
      {children}
      {toast && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 animate-bounce">
          <div className={`px-5 py-3 rounded-full shadow-xl font-medium text-sm flex items-center gap-2 border ${
            toast.type === 'danger' 
              ? 'bg-red-600 text-white border-red-500' 
              : toast.type === 'warning'
              ? 'bg-amber-500 text-white border-amber-400'
              : 'bg-emerald-600 text-white border-emerald-500'
          }`}>
            <span className="text-lg">
              {toast.type === 'danger' ? '⚠️' : toast.type === 'warning' ? '🔔' : '✅'}
            </span>
            <span>{toast.message}</span>
          </div>
        </div>
      )}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
