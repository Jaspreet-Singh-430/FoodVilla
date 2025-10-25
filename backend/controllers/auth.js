import bcrypt from 'bcrypt'
import User from '../models/user.js'
import genToken from '../utils/token.js'
import {SendOtpMail} from '../utils/mail.js'
export const signup=async(req,res)=>{
    try{
        const {fullname,email,password,mobileNo,role}=req.body
        let user=await User.findOne({email})
        if(user)
            return res.status(400).json({message:"User already exists"})
        if(password.length<6)
            return res.status(400).json({message:"password must be atleast 6 characters long"})
        if(mobileNo.length!=10)
            return res.status(400).json({message:"mobile number must have 10 digits"})
        const hashedPassword=await bcrypt.hash(password,10)
        user=await User.create({fullname,email,password:hashedPassword,mobileNo,role}) 
        const token=await genToken(user._id)
        res.cookie("token",token),{
            secure:false,
            sameSite:'strict',
            maxAge:7*24*60*60*1000,
            httpOnly:true
        }
        res.status(201).json({message:`user registered successfully ${user}`})

    }
    catch(err){
        res.status(500).json({message:`Signup error ${err}`})
    }
}
export const login=async(req,res)=>{
    try {
    const {email,password}=req.body
    const user=await User.findOne({email})
    if(!user) 
        return res.status(400).json({message:"User does not exist"})
    
    const isMatch=await bcrypt.compare(password,user.password)
    if(!isMatch)
        return res.status(400).json({message:"Password is incorrect"})
    const token=await genToken(user._id)
    res.cookie("token",token),{
        secure:false,
        sameSite:'strict',
        maxAge:7*24*60*60*1000,
        httpOnly:true
    }
    res.status(200).json({message:`Login successfull ${user}`})
}
    catch(err) {
        res.status(500).json({message:`Login error ${err}`})
    }
}
export const logout=async(req,res)=>
{
    try {
        res.clearCookie('token')
        return res.send("Logged out successfully")
    }
    catch(err) {
        res.status(500).json({message:`Logout error ${err}`})
    }
}
export const sendOtp=async (req,res)=>{
    try {
        const {email}=req.body
        const user=await User.findOne({email})
        if(!user)
            return res.status(400).json({message:"User does not exist"})
        const otp=Math.floor(1000+Math.random()*9000).toString()
        user.resetOTP=otp
        user.otpExpires=Date.now()+5*60*1000
        user.isOTPverified=false
        await user.save()
        await SendOtpMail(email,otp)
        return res.status(200).json({message:"OTP sent successfully"})
    }
    catch(err) {
        return res.status(500).json({message:`send otp error ${err.message}`})
    }
}
export const verifyOtp=async (req,res)=>{
    try{
        const {email,otp}=req.body
        const user=await User.findOne({email})
        if(!user || otp!=user.resetOTP || user.otp<Date.now())
            return res.status(400).json({message:"invalid/expired otp"})
        user.isOTPverified=true
        user.resetOTP=undefined
        user.otpExpires=undefined
        await user.save()
        return res.status(200).json({message:"OTP verified successfully"})
    }
    catch(err) {
        return res.status(500).json({message:`otp verification error ${err}`})
    }
}
export const ResetPassword=async(req,res)=>{
    try{
        const {email,newPassword}=req.body
        const user=await User.findOne({email})
        if(!user || !user.isOTPverified)
            res.status(400).json({message:"OTP verification required"})
        const hashedPassword=await bcrypt.hash(newPassword,10)
        user.password=hashedPassword
        user.isOTPverified=false
        await user.save()
        res.status(200).json({message:'Password reset successfully'})
    }
    catch(err){
        return res.status(500).json({message:`password reset error ${err}`})
    }
}
export const googleAuth=async(req,res)=>{
    try{
        let user=await User.findOne({email})
        let message="Login successful"
        if(!user){
        const {fullname,email,mobileNo,role}=req.body
        user=await User.create({fullname,email,mobileNo,role})
        message="Sign up successful"
        }
        const token=await genToken(user._id)
        res.cookie("token",token),{
            secure:false,
            sameSite:'strict',
            maxAge:7*24*60*60*1000,
            httpOnly:true
        }
        res.status(200).json({user,message})
    }
    catch(err){
        res.status(500).json({message:`Google auth error ${err}`})
    }
}
