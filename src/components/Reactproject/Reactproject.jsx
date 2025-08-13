import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // ✅ import for navigation
import './Reactproject.css';
import user_icon from '../Assets/person.png';
import email_icon from '../Assets/email.png';
import password_icon from '../Assets/password.png';

const Reactproject = () => {
  const [action, setaction] = useState("Login");
  const navigate = useNavigate(); // ✅ initialize useNavigate

  const handleLogin = () => {
    // You can add validation logic here if needed/////
    navigate('/dashboard'); // ✅ navigate to Dashboard/////
  };

  

  return (
    <div className='container'>
      <div className="header">
        <div className="text">{action}</div>
        <div className="underline"></div>
      </div>
      <div className="inputs">
        {action === "login" ? <div></div> : (
          <div className="input">
            <img src={user_icon} alt="" />
            <input type="text" placeholder="Name" />
          </div>
        )}
        <div className="input">
          <img src={email_icon} alt="" />
          <input type="email" placeholder="Email Id" />
        </div>
        <div className="input">
          <img src={password_icon} alt="" />
          <input type="password" placeholder="Password" />
        </div>
      </div>

      {action === "sign up" ? <div></div> : (
        <div className="forgot-password">Lost password? <span>Click Here!</span></div>
      )}

      <div className="submit-container">
        <div
          className={action === "Login" ? "submit gray" : "submit"}
          onClick={() => setaction("sign up")}
        >
          Sign Up
        </div>
        <div
          className={action === "sign up" ? "submit gray" : "submit"}
          onClick={handleLogin}
        >
          Login
        </div>
      </div>
    </div>
  );
};

export default Reactproject;
