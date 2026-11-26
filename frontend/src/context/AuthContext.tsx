import { createContext, useContext, useEffect, useState } from "react";
import { readLocal } from "../utils/preview";
import { auth } from "../firebase/firebase.config";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  type User,
  type UserCredential,
} from "firebase/auth";

type Account = Pick<User, "email" | "displayName" | "photoURL">;
const demoAccount: Account = { email: "reader@example.test", displayName: "Demo Reader", photoURL: null };

const AuthContext = createContext<{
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

const googleProvider = new GoogleAuthProvider();

import type { ReactNode } from "react";

export const AuthProvide = ({ children }: { children: ReactNode }) => {
  const [currentUser, setCurrentUser] = useState<Account | null>(() => !auth && readLocal("bookstore.demo", false) ? demoAccount : null);
  const [loading, setLoading] = useState(Boolean(auth));

  const enterDemo = () => {
    if (auth) return;
    localStorage.setItem("bookstore.demo", "true");
    setCurrentUser(demoAccount);
  };

  const registerUser = async (email: string, password: string) => {
    if (!auth) throw new Error("Firebase is not configured");
    return await createUserWithEmailAndPassword(auth, email, password);
  };

  const loginUser = async (email: string, password: string) => {
    if (!auth) throw new Error("Firebase is not configured");
    return await signInWithEmailAndPassword(auth, email, password);
  };

  const signInWithGoogle = async () => {
    if (!auth) throw new Error("Firebase is not configured");
    return await signInWithPopup(auth, googleProvider);
  };

  const logout = async () => {
    if (auth) return signOut(auth);
    localStorage.removeItem("bookstore.demo");
    setCurrentUser(null);
  };

  useEffect(() => {
    if (!auth) return;
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);

      if (user) {
        const { email, displayName, photoURL } = user;
        console.log({
          email,
          username: displayName,
          photo: photoURL,
        });
      }
    });

    return () => unsubscribe();
  }, []);

  const value = {
    enterDemo,
    currentUser,
    loading,
    registerUser,
    loginUser,
    signInWithGoogle,
    logout,
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
