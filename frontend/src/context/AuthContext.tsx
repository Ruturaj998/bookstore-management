import { useEffect, useState, type ReactNode } from "react";
import { AuthContext, type Account } from "./useAuth";
import ordersApi from "../redux/features/orders/ordersApi";
import { store } from "../redux/store";
import { readLocal } from "../utils/preview";
import { auth } from "../firebase/firebase.config";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  sendEmailVerification,
} from "firebase/auth";

const demoAccount: Account = { email: "reader@example.test", displayName: "Demo Reader", photoURL: null };

const googleProvider = new GoogleAuthProvider();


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
    const credential = await createUserWithEmailAndPassword(auth, email, password);
    try {
      await sendEmailVerification(credential.user);
    } finally {
      await signOut(auth);
    }
    return credential;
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
      store.dispatch(ordersApi.util.resetApiState());
      setCurrentUser(user);
      setLoading(false);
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
