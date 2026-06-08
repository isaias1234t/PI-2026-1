import React, { createContext, useState, useEffect } from "react";
import { api } from "../services/api";

type AuthData = { token: string; email: string; role: string; name: string; id: string };
type AuthContextType = {
  user: AuthData | null;
  login: (credentials: any) => Promise<void>;
  logout: () => void;
  loading: boolean;
};

export const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("bac_user");
    const token = localStorage.getItem("bac_token");
    if (stored && token) {
      setUser(JSON.parse(stored));
    }
    setLoading(false);
  }, []);

  const login = async (credentials: any) => {
    const response = await api.post("/auth/login", credentials);
    const data: AuthData = response.data;
    localStorage.setItem("bac_token", data.token);
    localStorage.setItem("bac_user", JSON.stringify(data));
    setUser(data);
  };

  const logout = () => {
    localStorage.removeItem("bac_token");
    localStorage.removeItem("bac_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};