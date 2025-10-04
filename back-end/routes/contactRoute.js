
const express=require('express');
const nodemailer=require("nodemailer")
const router = express.Router();

router.post("/contact", async (req, res) => {
  const { name, email, phone, message } = req.body;

  try {
    let transporter;
    let previewUrl = null;

    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      // Use real SMTP config from env
      transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });
    } else {
      // Fallback: create a test account and transporter (Ethereal) for dev/testing
      const testAccount = await nodemailer.createTestAccount();
      transporter = nodemailer.createTransport({
        host: 'smtp.ethereal.email',
        port: 587,
        auth: {
          user: testAccount.user,
          pass: testAccount.pass
        }
      });
    }

    const info = await transporter.sendMail({
      from: email,
      to: process.env.EMAIL_USER || process.env.TEST_TO || (process.env.EMAIL_FALLBACK || 'no-reply@example.com'),
      subject: `New Contact Form Submission from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\nMessage: ${message}`,
    });

    // If using Ethereal, get the preview URL to help testing
    if (nodemailer.getTestMessageUrl && nodemailer.getTestMessageUrl(info)) {
      previewUrl = nodemailer.getTestMessageUrl(info);
    }

    res.status(200).json({ message: "Email sent successfully!", previewUrl });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error sending email", error: error.message });
  }
});

module.exports = router; 
