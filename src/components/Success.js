import React from "react";
import { useNavigate } from "react-router-dom";
import "./Success.css";

const Success = () => {
  const navigate = useNavigate();

  return (
    <div className="success-container">
      <div className="success-card">
        <div className="checkmark">✓</div>

        <h2>Success!</h2>
        <p>Your password has been updated successfully.</p>

        <button onClick={() => navigate("/")}>
          Go to Login
        </button>
      </div>
    </div>
  );
};

export default Success;
