import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config();

const transporter = nodemailer.createTransport({
  service: 'Gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

/**
 * Sends an email based on the action type (signup or forgot).
 * @param {string} email - Recipient email
 * @param {string} type - "signup" or "forgot"
 * @param {Object} data - Contains either `code` for signup or `resetLink` for forgot password
 */
export const sendVerificationEmail = async (email, type, data) => {
  try {
    let subject = "";
    let html = "";

    if (type === "signup") {
      subject = "Verify Your Email - Level X";
      html = `
        <p>Welcome to Level X!</p>
        <p>Your email verification code is:</p>
        <h2>${data}</h2>
        <p>This code will expire in 10 minutes.</p>
      `;
    } else if (type === "forgot") {
      subject = "Reset Your Password - Level X";
      html = `
        <p>You requested to reset your password.</p>
        <p>Click the link below to reset it:</p>
        <a href="${data}">${data}</a>
        <p>This link will expire in 24 hours.</p>
        <p>If you didn't request this, please ignore this email.</p>
      `;
    } else {
      throw new Error("Invalid email type or missing data");
    }

    await transporter.sendMail({
      from: `"Level X Support" <${process.env.EMAIL_USER}>`,
      to: email,
      subject,
      html
    });

    console.log(`Email (${type}) sent to ${email}`);
  } catch (err) {
    console.error("Failed to send email:", err);
    throw err;
  }
};
