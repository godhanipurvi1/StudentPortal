import { useState } from "react";
import "./ForgotPassword.css";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false); // New: tracking request status

  const handleSubmit = async (e) => { // Added 'async'
    e.preventDefault();

    // 1. Client-side Validation
    if (!email) {
      setError("Email is required");
      setSuccess("");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Enter a valid email address");
      setSuccess("");
      return;
    }

    // Clear previous states and start loading
    setError("");
    setSuccess("");
    setIsLoading(true);

    try {
      // 2. The API Call
      const response = await fetch("http://localhost:5000/api/forgot-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        // 3. Success Logic
        setSuccess("If an account exists, a reset link has been sent! 📧");
        setEmail(""); 
      } else {
        // 4. Server-side Error Logic (e.g., user not found or server error)
        setError(data.message || "Something went wrong.");
      }
    } catch (err) {
      // 5. Network Error Logic
      setError("Failed to connect to the server.");
    } finally {
      setIsLoading(false); // Stop loading regardless of outcome
    }
  };

  return (
    <div className="fp-container">
      <div className="fp-card">
        <h2>Forgot Password</h2>
        <p>Enter your registered email</p>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isLoading} // Disable input while loading
          />

          {error && <span className="error">{error}</span>}
          {success && <span className="success">{success}</span>}

          <button type="submit" disabled={isLoading}>
            {isLoading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default ForgotPassword;