import React, { createContext, useContext, useEffect, useState } from "react";
import {
  onAuthStateChanged,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail
} from "firebase/auth";
import { auth } from "../firebase/config";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [theme,setTheme]=useState("light");

  useEffect(()=>{
    const unsub=onAuthStateChanged(auth, (u) => {
      setUser(u ? { uid: u.uid, displayName: u.displayName, email: u.email, photoURL: u.photoURL } : null);
    });
    return () => unsub();
  }, []);

  const provider=new GoogleAuthProvider();
  const loginWithGoogle=()=>signInWithPopup(auth, provider);
  const logout=()=>signOut(auth);
  const registerWithEmail=(email, password) => createUserWithEmailAndPassword(auth, email, password);
  const loginWithEmail=(email, password) => signInWithEmailAndPassword(auth, email, password);
  const resetPassword=(email) => sendPasswordResetEmail(auth, email);

  return (
    <AuthContext.Provider value={{
      user,
      loginWithGoogle,
      logout,
      registerWithEmail,
      loginWithEmail,
      resetPassword,
      theme,
      setTheme
    }}>
      {children}
    </AuthContext.Provider>
  );
};
export const useAuth = () => useContext(AuthContext);
