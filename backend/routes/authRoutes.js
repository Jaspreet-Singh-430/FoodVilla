import express from 'express'
import {signup,login,logout,sendOtp,verifyOtp,ResetPassword,googleAuth} from '../controllers/auth.js'
const authRouter=express.Router()
authRouter.post('/signup',signup)
authRouter.post('/login',login)
authRouter.post('/logout',logout)
authRouter.post('/send-otp',sendOtp)
authRouter.post('/verify-otp',verifyOtp)
authRouter.post('/reset-password',ResetPassword)
authRouter.post('/google-auth',googleAuth)
export default authRouter