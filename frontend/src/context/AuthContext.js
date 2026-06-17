// src/context/AuthContext.js
import { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      setUser({ token });
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      console.log("🔄 Tentative de connexion avec :", { email, password });

      const res = await api.post('/login', { email, password });
      
      console.log("✅ Réponse du serveur :", res.data);

      const token = res.data.token || res.data.access_token;
      
      if (!token) throw new Error("Aucun token reçu");

      localStorage.setItem('token', token);
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      
      setUser({ token, ...res.data.user });
      return res.data;

    } catch (error) {
      console.error("❌ Erreur complète :", error.response?.data || error.message);
      console.error("Status :", error.response?.status);
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    delete api.defaults.headers.common['Authorization'];
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};