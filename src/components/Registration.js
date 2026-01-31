import React from "react";
import "./Registration.css";

function Register() {
  return (
    <div className="app">
      <div className="login-card">
        <h2>Create Account</h2>
        <p style={{ opacity: 0.8, fontSize: "0.9rem" }}>
          Join us and start your journey ✨
        </p>

        <input type="text" placeholder="Full Name" />
        <input type="email" placeholder="Email Address" />
        <input type="password" placeholder="Password" />
        <input type="password" placeholder="Confirm Password" />

        <button>Register</button>

        <p style={{ margin: "15px 0 5px" }}>or sign up with</p>

        <div className="socials">
          <button className="google">Google</button>
          <button className="github">GitHub</button>
          <button className="facebook">Facebook</button>
        </div>

        <p style={{ marginTop: "15px", fontSize: "0.9rem" }}>
          Already have an account?{" "}
          <a href="/">Login</a>
        </p>
      </div>
    </div>
  );
}

export default Register;
