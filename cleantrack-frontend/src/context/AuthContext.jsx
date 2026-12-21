
import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("cleantrack_user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  useEffect(() => {
    const interceptorId = api.interceptors.response.use(
      (response) => response,
      (error) => {
        const requestUrl = error.config?.url || "";
        const isAuthenticationRequest =
          requestUrl.endsWith("/auth/login") ||
          requestUrl.endsWith("/auth/register");

        const hasApplicationError =
          typeof error.response?.data?.message === "string";

        if (
          error.response?.status === 401 &&
          !isAuthenticationRequest &&
          !hasApplicationError
        ) {
          localStorage.removeItem("cleantrack_token");
          localStorage.removeItem("cleantrack_user");
          sessionStorage.setItem("cleantrack_session_expired", "true");
          setUser(null);
        }

        return Promise.reject(error);
      },
    );

    return () => {
      api.interceptors.response.eject(interceptorId);
    };
  }, []);

  // Register user through Spring Boot
  const register = async (userData) => {
    const response = await api.post("/auth/register", userData);

    const { token, user: registeredUser } = response.data;

    localStorage.setItem("cleantrack_token", token);
    localStorage.setItem(
      "cleantrack_user",
      JSON.stringify(registeredUser)
    );

    setUser(registeredUser);

    return registeredUser;
  };

  // Login through Spring Boot
  const login = async (email, password) => {
    const response = await api.post("/auth/login", {
      email,
      password
    });

    const { token, user: loggedInUser } = response.data;

    localStorage.setItem("cleantrack_token", token);
    localStorage.setItem(
      "cleantrack_user",
      JSON.stringify(loggedInUser)
    );

    setUser(loggedInUser);

    return loggedInUser;
  };

  const logout = () => {
    localStorage.removeItem("cleantrack_token");
    localStorage.removeItem("cleantrack_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
