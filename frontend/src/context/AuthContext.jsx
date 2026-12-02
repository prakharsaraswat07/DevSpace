import { createContext, useContext, useEffect, useState } from 'react';
import api from '../api';
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (!localStorage.getItem('devhub_token')) { setLoading(false); return; }
    api.get('/auth/me').then(r => setUser(r.data.user)).catch(() => localStorage.removeItem('devhub_token')).finally(() => setLoading(false));
  }, []);
  const login = async (payload, mode = 'login') => {
    const { data } = await api.post(`/auth/${mode}`, payload);
    localStorage.setItem('devhub_token', data.token); setUser(data.user); return data.user;
  };
  const logout = () => { localStorage.removeItem('devhub_token'); setUser(null); };
  return <AuthContext.Provider value={{ user, loading, login, logout, setUser }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
