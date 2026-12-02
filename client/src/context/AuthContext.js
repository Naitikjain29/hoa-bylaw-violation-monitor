
"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect
} from "react";

import { useRouter } from "next/navigation";
import api from "@/services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const router = useRouter();

  // CHECK EXISTING LOGIN SESSION
  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem("hoa_token");

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const res = await api.get("/auth/me");

        const loggedInUser = res.data.user;

        setUser(loggedInUser);

        localStorage.setItem(
          "hoa_user",
          JSON.stringify(loggedInUser)
        );

      } catch (error) {
        localStorage.removeItem("hoa_token");
        localStorage.removeItem("hoa_user");

        setUser(null);

      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  // LOGIN
  const login = async (email, password) => {
    const res = await api.post("/auth/login", {
      email,
      password
    });

    const { token, user: loggedInUser } = res.data;

    localStorage.setItem("hoa_token", token);

    localStorage.setItem(
      "hoa_user",
      JSON.stringify(loggedInUser)
    );

    setUser(loggedInUser);

    // Return user so LoginPage can check the role
    return loggedInUser;
  };

  // REGISTER
  const register = async (formData) => {
    const res = await api.post("/auth/register", formData);

    const { token, user: newUser } = res.data;

    localStorage.setItem("hoa_token", token);

    localStorage.setItem(
      "hoa_user",
      JSON.stringify(newUser)
    );

    setUser(newUser);

    router.push("/dashboard");

    return newUser;
  };

  // LOGOUT
  const logout = () => {
    localStorage.removeItem("hoa_token");
    localStorage.removeItem("hoa_user");

    setUser(null);

    router.replace("/login");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
