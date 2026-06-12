import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { getToken, setToken, clearToken } from '../utils/storage';
import * as authSvc from '../services/auth.service';
import { getMe } from '../services/user.service';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const bootstrap = useCallback(async () => {
    if (!getToken()) { setLoading(false); return; }
    try { setUser(await getMe()); }
    catch { clearToken(); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { bootstrap(); }, [bootstrap]);

  const login = async (creds) => {
    const { token, user } = await authSvc.login(creds);
    setToken(token); setUser(user);
    return user;
  };

  const register = async (data) => {
    const { token, user } = await authSvc.register(data);
    setToken(token); setUser(user);
    return user;
  };

  const logout = () => { clearToken(); setUser(null); };
  const refresh = async () => setUser(await getMe());

  return (
    <AuthContext.Provider value={{ user, setUser, loading, login, register, logout, refresh }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
