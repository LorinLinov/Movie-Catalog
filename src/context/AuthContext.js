import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // Демо логика – без реален сървър. Приема всеки попълнен имейл/парола.
  const login = (email, password) => {
    if (!email.trim() || !password.trim()) {
      return { success: false, message: 'Моля, попълни имейл и парола.' };
    }
    setUser({ name: email.split('@')[0], email: email.trim() });
    return { success: true };
  };

  const register = (name, email, password) => {
    if (!name.trim() || !email.trim() || !password.trim()) {
      return { success: false, message: 'Моля, попълни всички полета.' };
    }
    setUser({ name: name.trim(), email: email.trim() });
    return { success: true };
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
