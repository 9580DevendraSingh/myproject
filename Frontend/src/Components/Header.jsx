
import React from "react";
import { Link } from "react-router-dom";
import { useNavigate } from 'react-router-dom';
import './Header.css';
function Header({ login, setLogin }) {
  const navigate = useNavigate();


const handleLogout = () => {
  setLogin(false);
  setUser(null);
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  navigate('/login');
};


  return (
    <header className="header">
    <div className="nav-container">
        <nav>
          <ul className="nav-links">
          <li><Link to ="/">Home</Link></li>
          <li><Link to = "/services">Services</Link></li>
          <li><Link to = "/userdetails">UserDetails</Link></li>
          <li><Link to ="/about">About Us</Link></li>
        </ul>
      </nav>




      {login ? (
          <button className="button" onClick={handleLogout}>LOGOUT</button>
        ) : (
          <Link to="/login" className="button">LOGIN</Link>
        )}



      </div>
    </header>
  );
}

export default Header;

