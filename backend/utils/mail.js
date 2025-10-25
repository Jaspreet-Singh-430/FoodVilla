import nodemailer from "nodemailer";
import dotenv from 'dotenv'
dotenv.config()
// Create a test account or replace with real credentials.
const transporter = nodemailer.createTransport({
  service:"Gmail",
  port: 465,
  secure: true, // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL,
    pass: process.env.PASSWORD,
  },
});
export const SendOtpMail=async(to,otp)=>{
await transporter.sendMail({
    from: process.env.EMAIL,
    to:to,
    subject:"Reset your password",
    html:`Your OTP for password reset is <b>${otp}</b>. It will expire in 5 minutes`
})
}