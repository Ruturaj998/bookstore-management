import { createContext, useContext } from "react";
import type { User, UserCredential } from "firebase/auth";

export type Account = Pick<User, "email" | "displayName" | "photoURL">;

export const AuthContext = createContext<{
  enterDemo: () => void;
  currentUser: Account | null;
  loading: boolean;
  registerUser: (email: string, password: string) => Promise<UserCredential>;
  loginUser: (email: string, password: string) => Promise<UserCredential>;
  signInWithGoogle: () => Promise<UserCredential>;
  logout: () => Promise<void>;
}>({
  enterDemo: () => {},
  currentUser: null,
  loading: true,
  registerUser: async () => {
    throw new Error("registerUser function not implemented");
  },
  loginUser: async () => {
    throw new Error("loginUser function not implemented");
  },
  signInWithGoogle: async () => {
    throw new Error("signInWithGoogle function not implemented");
  },
  logout: async () => {
    throw new Error("logout function not implemented");
  },
});

export const useAuth = () => {
  return useContext(AuthContext);
};
