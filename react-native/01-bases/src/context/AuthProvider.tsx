import { useEffect, useState, type PropsWithChildren } from "react";
import { AuthContext } from "./AuthContext";
import { type AuthStatus, type User } from "../types/AuthState";

export const AuthProvider = ({ children }: PropsWithChildren) => {
  const [status, setStatus] = useState<AuthStatus>("checking");
  const [user, setUser] = useState<User>();

  const loginWithEmailPassword = (email: string, password: string) => {
    console.log(password);
    setUser({
      name: "Manuel",
      email: email,
    });

    setStatus("authenticated");
  };

  const logout = () => {
    setStatus("unauthenticated");
    setUser(undefined);
  };

  useEffect(() => {
    setTimeout(() => {
      setStatus("unauthenticated");
    }, 1500);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        status: status,
        user: user,

        // Getter
        isChecking: status === "checking",
        isAuthenticated: status === "authenticated",

        // Method
        loginWithEmailPassword,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
