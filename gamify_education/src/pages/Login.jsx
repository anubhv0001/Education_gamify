import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { loginWithGoogle, registerWithEmail, loginWithEmail, resetPassword } = useAuth();
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [mode, setMode] = useState("signin");
  const [err, setErr] = useState(null);
  const nav = useNavigate();

  async function handleGoogle() {
    try {
      await loginWithGoogle();
      nav("/");
    } catch (e) {
      console.error(e); setErr("Google sign-in failed");
    }
  }

  async function handleEmailAuth(e) {
    e.preventDefault();
    try {
      if (mode === "register") await registerWithEmail(email, pw);
      else await loginWithEmail(email, pw);
      nav("/");
    } catch (e) {
      console.error(e); setErr(e.message);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md bg-white dark:bg-slate-800 p-6 rounded-lg shadow">
        <h2 className="text-xl font-bold mb-4">{mode === "register" ? "Create account" : "Sign in"}</h2>

        <button onClick={handleGoogle} className="w-full bg-blue-600 text-white px-4 py-2 rounded mb-3">Sign in with Google</button>

        <form onSubmit={handleEmailAuth} className="space-y-3">
          <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="w-full p-2 rounded border" />
          <input value={pw} onChange={e=>setPw(e.target.value)} placeholder="Password" type="password" className="w-full p-2 rounded border" />
          <button type="submit" className="w-full bg-indigo-600 text-white px-4 py-2 rounded">{mode === "register" ? "Register" : "Sign in"}</button>
        </form>

        <div className="mt-3 text-sm text-gray-500">
          <button onClick={() => setMode(mode === "register" ? "signin" : "register")}>
            {mode === "register" ? "Have an account? Sign in" : "New? Create an account"}
          </button>
        </div>

        {err && <div className="mt-3 text-sm text-red-500">{err}</div>}
      </div>
    </div>
  );
}
