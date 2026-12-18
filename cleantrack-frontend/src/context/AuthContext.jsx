
import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

const demoUsers = [
  {
    id: 1,
    name: "Demo Citizen",
    email: "citizen@cleantrack.demo",
    password: "password",
    role: "CITIZEN"
  },
  {
    id: 2,
    name: "Demo Worker",
    email: "worker@cleantrack.demo",
    password: "password",
    role: "WORKER"
  },
  {
    id: 3,
    name: "Demo Admin",
    email: "admin@cleantrack.demo",
    password: "password",
    role: "ADMIN"
  }
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    return JSON.parse(localStorage.getItem("cleantrack_user"));
  });

  const login = (email, password) => {
    const registeredUsers = JSON.parse(
      localStorage.getItem("cleantrack_users") || "[]"
    );

    const allUsers = [...demoUsers, ...registeredUsers];

    const foundUser = allUsers.find(
      u => u.email.toLowerCase() === email.toLowerCase()
        && u.password === password
    );

    if (!foundUser) {
      return false;
    }

    const loggedInUser = {
      id: foundUser.id,
      name: foundUser.name,
      email: foundUser.email,
      role: foundUser.role
    };

    localStorage.setItem(
      "cleantrack_user",
      JSON.stringify(loggedInUser)
    );

    setUser(loggedInUser);

    return true;
  };

  const logout = () => {
    localStorage.removeItem("cleantrack_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
