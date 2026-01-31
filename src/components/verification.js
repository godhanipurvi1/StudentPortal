import React, { useState, useRef } from "react";
import "./Verification.css";
import { useNavigate } from "react-router-dom";


function Verification() {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const inputRefs = [useRef(), useRef(), useRef(), useRef()];
  const navigate = useNavigate();


  const handleChange = (index, value) => {
    if (isNaN(value)) return; // Only allow numbers

    const newOtp = [...otp];
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);

    // Move to next input if value is entered
    if (value && index < 3) {
      inputRefs[index + 1].current.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    // Move to previous input on backspace if current is empty
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs[index - 1].current.focus();
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <a href="/forgot-password" className="back-link">‹ Back to login</a>
        
        <h2>Verification</h2>
        <p className="subtitle">
          Enter your 4 digit code that you received on your email.
        </p>

        <div className="otp-container">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={inputRefs[index]}
              
             inputMode="numeric"
              type="tel"
              pattern="[0-9]*"
              className="otp-input"
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              maxLength="1"
            />
          ))}
        </div>

        
        <button
  className="primary-btn"
  onClick={() => navigate("/new-password")}
>
  Recover Password
</button>

        
        <p className="footer-link" style={{marginTop: '20px'}}>
          If you didn't receive a code? <a href="#resend">Resend</a>
        </p>
      </div>
    </div>
  );
}

export default Verification;