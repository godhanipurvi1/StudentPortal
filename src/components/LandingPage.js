import React from "react";
import "./LandingPage.css";
import illustration from "./illustration.jpg"; // Your uploaded image

function LandingPage() {
  return (
    <div className="landing-page">
      <div className="content">
        <h1>
          Fly your way <br /> <span>to education</span>
        </h1>
        <p>
          Learn anything, anywhere, anytime. Join our courses and explore
          endless opportunities.
        </p>
        <button className="signup-btn">Sign Up</button>
      </div>
      <div className="illustration">
        <img src={illustration} alt="Education Illustration" />
      </div>
    </div>
  );
}

export default LandingPage;
