import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout, theme, setTheme } = useAuth();
  const navigate = useNavigate();

  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3">
      <div className="container flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button className="text-lg font-bold" onClick={() => navigate("/")}>EduGamify</button>
          <Link to="/leaderboards" className="text-sm opacity-90 hover:opacity-100">Leaderboard</Link>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={toggleTheme} className="px-3 py-1 bg-white/20 rounded">Theme</button>
          {user ? (
            <>
              <Link to="/profile" className="flex items-center gap-2">
                <img src={user.photoURL || `https://avatars.dicebear.com/api/initials/${user.displayName || user.email}.svg`} alt="avatar" className="w-8 h-8 rounded-full" />
              </Link>
              <button onClick={logout} className="bg-white text-blue-600 px-3 py-1 rounded">Logout</button>
            </>
          ) : (
            <Link to="/login" className="bg-white text-blue-600 px-3 py-1 rounded">Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
}
