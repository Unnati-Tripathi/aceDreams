// backend/routes/contactRoutes.js
const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');

router.post('/send-request', async (req, res) => {
  const { email, contact, message } = req.body;

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: 'unnatitripathi670@gmail.com', // Admin Email
      pass: process.env.EMAIL_PASSWORD // Google App Password (NOT your login password)
    }
  });

  const mailOptions = {
    from: email, 
    to: 'unnatitripathi670@gmail.com', // RECEIVER (Your Admin Email)
    subject: `New Mentorship Request from ${email}`,
    text: `Student Details:\nEmail: ${email}\nContact: ${contact}\nMessage: ${message}`
  };

  try {
    await transporter.sendMail(mailOptions);
    res.status(200).json({ success: true });
  } catch (error) {
    console.error("Nodemailer Error:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});


module.exports = router;