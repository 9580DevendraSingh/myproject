import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './Pages/Login.jsx';
import Signup from './Pages/Signup.jsx';
import Home from './Pages/Home.jsx';
import About from './Pages/About.jsx';
import Header from './Components/Header.jsx';
import Footer from './Components/Footer.jsx';
import UserDetails from './Pages/UserDetails';
import Services from './Pages/Services';
import './App.css';
import React, { useState, useEffect } from 'react';

function App() {
  const [user, setUser] = useState(null);
  const [login, setLogin] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    if (token && userData) {
      setLogin(true);
      setUser(JSON.parse(userData));
    }
  }, []);

  return (
    <Router>
      <Header login={login} setLogin={setLogin} />
      <div className="App">
        <Routes>
          <Route path="/" element={login ? <Home /> : <Navigate to="/login" />} />
          <Route path="/login" element={<Login setLogin={setLogin} setUser={setUser} />} />
          <Route path="/signup" element={login ? <Navigate to="/login" /> : <Signup setUser={setUser} setLogin={setLogin} />} />

          <Route path="/about" element={login ? <About /> : <Navigate to="/login" />} />
          <Route path="/services" element={login ? <Services /> : <Navigate to="/login" />} />
          <Route path="/userdetails" element={login ? <UserDetails user={user} /> : <Navigate to="/login" />} />

        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;
