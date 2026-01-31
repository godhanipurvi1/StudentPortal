// backend/routes/auth.js
const express = require('express');
const crypto = require('crypto'); // Built-in Node tool for tokens
const router = express.Router();

router.post('/forgot-password', async (req, res) => {
  const { email } = req.body;

  // 1. Check if user exists in your database
  const user = await User.findOne({ email });
  
  // Security Tip: Even if user doesn't exist, don't tell the sender!
  if (!user) {
    return res.status(200).json({ message: "Check your email for a link." });
  }

  // 2. Create a unique, temporary token
  const resetToken = crypto.randomBytes(32).toString("hex");
  
  // 3. Save hashed token and expiry (e.g., 1 hour) to the database
  user.resetPasswordToken = crypto.createHash("sha256").update(resetToken).digest("hex");
  user.resetPasswordExpire = Date.now() + 3600000; 
  await user.save();

  // 4. Construct the URL and send the email
  const resetUrl = `http://localhost:3000/passwordreset/${resetToken}`;
  
  try {
    // Logic to send email via Nodemailer or SendGrid goes here
    await sendEmail({ to: user.email, subject: "Password Reset", text: resetUrl });
    res.status(200).json({ success: true, data: "Email Sent" });
  } catch (err) {
    res.status(500).json({ message: "Email could not be sent" });
  }
});