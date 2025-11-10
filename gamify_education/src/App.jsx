import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import PlayQuiz from "./pages/PlayQuiz";
import LeaderBoardPage from "./pages/LeaderBoardPage";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import { useAuth } from "./context/AuthContext";


export default function App(){
 const {theme}=useAuth();
 React.useEffect(()=>{
    document.documentElement.setAttribute("data-theme",theme)
 },[theme])

 return (
    
    <BrowserRouter>
    <Navbar />
    <Routes>
       <Route path="/" element={<Home />} />
        <Route path="/play/:id" element={<PlayQuiz />} />
        <Route path="/leaderboards" element={<LeaderBoardPage />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/login" element={<Login />} />
       </Routes>
    </BrowserRouter>
    
 );
}