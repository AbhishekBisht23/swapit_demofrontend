import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getUserProfile, loginUser as apiLogin, logoutUser as apiLogout, registerUser as apiRegister } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await getUserProfile();
        setUser(res.data.data);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const login = useCallback(async (payload) => {
    // payload already has the correct shape: { username, password } OR { email, password }
    const res = await apiLogin(payload);
    // Backend response: { statusCode, data: { User: {...} }, message }
    setUser(res.data.data.User);
    return res.data;
  }, []);

  const register = useCallback(async (payload) => {
    const res = await apiRegister(payload);
    return res.data;
  }, []);

  const logout = useCallback(async () => {
    try { await apiLogout(); } catch { /* ignore */ }
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
