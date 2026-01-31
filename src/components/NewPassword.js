import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./NewPassword.css";

const NewPassword = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }
    setError("");
    navigate("/success");
  };

  return (
    <div className="newpass-container">
      <div className="newpass-card">
        <h2>New Password</h2>
        <p>Enter your new password</p>

        {error && <div className="error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <label>New Password</label>
          <div style={{ position: "relative" }}>
            <input
              type={passwordVisible ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter new password"
              required
            />
            <span
              onClick={() => setPasswordVisible(!passwordVisible)}
              style={{
                position: "absolute",
                right: "10px",
                top: "12px",
                cursor: "pointer",
              }}
            >
              {passwordVisible ? "🙈" : "👁️"}
            </span>
          </div>

          <label>Confirm Password</label>
          <div style={{ position: "relative" }}>
            <input
              type={passwordVisible ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm password"
              required
            />
            <span
              onClick={() => setPasswordVisible(!passwordVisible)}
              style={{
                position: "absolute",
                right: "10px",
                top: "12px",
                cursor: "pointer",
              }}
            >
              {passwordVisible ? "🙈" : "👁️"}
            </span>
          </div>

          <button type="submit"
          
          >Update Password</button>
        </form>
      </div>
    </div>
  );
};

export default NewPassword;
