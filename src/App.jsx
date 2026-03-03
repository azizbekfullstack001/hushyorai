import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { App as AntdApp } from 'antd'; // Ant Design App komponentini import qilamiz

// Sahifalarni import qilish
import Navbar from './pages/Navbar';
import Home from './pages/Home';
import Services from './pages/Services';
import Psychologists from './pages/Psychologists';
import Blog from './pages/Blog';
import Quiz from "./pages/Quiz";
import Payment from "./pages/Payment";
import Profile from "./pages/Profile";
import Login from "./pages/Login";      
import Register from "./pages/Register";
import Mentor from "./pages/Mentor";
import Admin from './pages/Admin';
import MentorProfile from "./pages/MentorProfile";
import Chat from "./pages/Chat";

function App() {
  return (
    /* AntdApp barcha antd xabarlari (message, modal, notification) 
       kontekstini to'g'ri boshqarish uchun kerak */
    <AntdApp> 
      <Router>
        {/* Navbar barcha sahifalarda ko'rinishi uchun */}
        <Navbar /> 
        
        {/* Sahifa kontenti Navbar-ning tagida qolib ketmasligi uchun padding */}
        <div style={{ paddingTop: '70px', minHeight: '100vh', background: '#f0f2f5' }}> 
          <Routes>
            {/* Asosiy umumiy sahifalar */}
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/psychologists" element={<Psychologists />} />
            <Route path="/blog" element={<Blog />} />
            
            {/* Kirish va Ro'yxatdan o'tish sahifalari */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            {/* Foydalanuvchi shaxsiy sahifalari */}
            <Route path="/profile" element={<Profile />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/mentor" element={<Mentor />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/profilementor" element={<MentorProfile/>} />
            <Route path="/chat" element={<Chat />} />

            {/* Agar foydalanuvchi mavjud bo'lmagan manzilga kirsa, Home-ga yuboradi */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </Router>
    </AntdApp>
  );
}

export default App;