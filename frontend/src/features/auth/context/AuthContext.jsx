"use client";
import { createContext, useContext, useMemo } from "react";
import { useMe } from "../api/useMe";

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const { data: user, isLoading } = useMe();

  const value = useMemo(() => ({ user, isLoading }), [user, isLoading]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

const useAuth = () => useContext(AuthContext);

export { AuthProvider, useAuth };
