import './Login.css';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Login({ setUser, setLogin }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginHandler = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:8000/api/login", {
        email,
        password,
      });

      if (response.data) {
        setUser(response.data);
        setLogin(true);
        localStorage.setItem('token', 'user-auth-token');
        localStorage.setItem('user', JSON.stringify(response.data));
        navigate('/userdetails');
      }
   } catch (error) {
      console.error("❌ Login failed:", error);
      setError(error.response?.data?.error || "Login failed. Please try again.");
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-form-container">
        <h2>Login Form</h2>

        <div className="tab-switch">
          <button className="active">Login</button>
          <button onClick={() => navigate('/signup')}>Signup</button>
        </div>

        <form className="login-form" onSubmit={loginHandler}>
          <div className="form-group">
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="forgot-password">
            <a href="#">Forgot password?</a>
          </div>

          <button type="submit" className="login-button">Login</button>
        </form>

        <p className="signup-link">
          Not a member? <span onClick={() => navigate('/signup')}>Signup now</span>
        </p>
      </div>
    </div>
  );
}

export default Login;
