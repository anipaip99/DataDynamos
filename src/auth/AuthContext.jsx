import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // Check localStorage on app load
  useEffect(() => {
    const stored = localStorage.getItem("sentinel_user");
    if (stored) {
      setUser(JSON.parse(stored));
    }
  }, []);

  const signup = (email, password, name) => {
    // Get existing users
    const existing = JSON.parse(
      localStorage.getItem("sentinel_users") || "[]"
    );

    // Check if email already exists
    if (existing.find(u => u.email === email)) {
      throw new Error("Email already registered.");
    }

    // Save new user
    const newUser = {
      id:        crypto.randomUUID(),
      name,
      email,
      // NOTE: In production use bcrypt — localStorage is demo only
      password,
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem(
      "sentinel_users",
      JSON.stringify([...existing, newUser])
    );

    // Auto login after signup
    const sessionUser = { id: newUser.id, name, email };
    localStorage.setItem("sentinel_user", JSON.stringify(sessionUser));
    setUser(sessionUser);
  };

  const login = (email, password) => {
    const existing = JSON.parse(
      localStorage.getItem("sentinel_users") || "[]"
    );
    const found = existing.find(
      u => u.email === email && u.password === password
    );
    if (!found) {
      throw new Error("Invalid email or password.");
    }
    const sessionUser = { id: found.id, name: found.name, email };
    localStorage.setItem("sentinel_user", JSON.stringify(sessionUser));
    setUser(sessionUser);
  };

  const logout = () => {
    localStorage.removeItem("sentinel_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);