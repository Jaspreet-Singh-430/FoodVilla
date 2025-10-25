import React,{useState} from 'react'
import { IoIosArrowRoundBack } from "react-icons/io";
import {useNavigate} from 'react-router-dom'
import axios from 'axios'
import {serverUrl} from '../App.jsx'
export default function ForgotPassword() {
    const navigate=useNavigate()
    const [step,setStep]=useState(1)
    const [email,setEmail]=useState('')
    const [otp,setOTP]=useState('')
    const [newPassword,setNewPassword]=useState('')
    const [confPassword,setConfPassword]=useState('')
    const[err,setErr]=useState('')
    const HandleSendOtp=async(req,res)=>{
        try {
            const result=await axios.post(`${serverUrl}/api/auth/send-otp`,{
                email
            },{withCredentials:true})
            console.log(result)
            setErr('')
            setStep(2)
        }
        catch(err){
            console.log(err.message)
            setErr(err.response.data.message)
        }
    }
    const HandleVerifyOtp=async(req,res)=>{
        try {
            const result=await axios.post(`${serverUrl}/api/auth/verify-otp`,{
                email,otp
            },{withCredentials:true})
            console.log(result)
            setErr('')
            setStep(3)
        }
        catch(err){
            setErr(err.response.data.message)
            console.log(err.message)
        }
    }
    const HandleResetPassword=async(req,res)=>{
        try {
            const result=await axios.post(`${serverUrl}/api/auth/reset-password`,{
                email,newPassword
            },{withCredentials:true})
            console.log(result)
            setErr('')
            navigate('/login')
        }
        catch(err){
            setErr(err.response.data.message)
            console.log(err.message)
        }
    }
    return(
        <div className='flex w-full justify-center min-h-screen items-center p-4' style={{backgroundColor:'#fff9f6'}}>
            <div className='bg-white rounded-xl shadow-lg w-full max-w-md p-8'>
                <div className="flex items-center gap-4 mb-4">
                <IoIosArrowRoundBack size={30} className="text-[#ff4d2d]cursor-pointer"onClick={(e)=>navigate("/login")}/>
                    <h1 className="text-2xl font-bold text-center text-[#ff4d2d]">Forgot Password</h1>
                    </div>
                {step===1 && <div>
                    <div className="mb-6">
                <label htmlFor="email" className="block text-gray-700 font-medium mb-1">Email</label>
                <input type="email" className="w-full border-[1px] border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-orange-500" onChange={(e)=>setEmail(e.target.value)} value={email} placeholder="Enter your email" ></input>
            </div>
            <button className={`w-full py-2 font-semibold rounded-lg transition-duration-200 cursor-pointer bg-[#e64323] text-white hover:bg-[#ff4d2d] text-white`} onClick={HandleSendOtp}>Send OTP</button>
            {err?<p className="text-red-500 text-center my-[10px]">*{err}</p>:''}
                    </div>
                    }
                    {step==2 && <div>
                    <div className="mb-6">
                <label htmlFor="otp" className="block text-gray-700 font-medium mb-1">OTP</label>
                <input type="text" className="w-full border-[1px] border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-orange-500" onChange={(e)=>setOTP(e.target.value)} value={otp} placeholder="Enter OTP" ></input>
            </div>
            <button className={`w-full py-2 font-semibold rounded-lg transition-duration-200 cursor-pointer bg-[#e64323] text-white hover:bg-[#ff4d2d] text-white`} onClick={HandleVerifyOtp}>Verify OTP</button>
            {err?<p className="text-red-500 text-center my-[10px]">*{err}</p>:''}
                    </div>}
                    {step==3 && <div>
                    <div className="mb-6">
                <label htmlFor="newPassword" className="block text-gray-700 font-medium mb-1">New Password</label>
                <input type="password" className="w-full border-[1px] border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-orange-500" placeholder="Enter new password" onChange={(e)=>setNewPassword(e.target.value)} value={newPassword}></input>
            </div>
            <div className="mb-6">
                <label htmlFor="confPassword" className="block text-gray-700 font-medium mb-1">Confirm Password</label>
                <input type="password" className="w-full border-[1px] border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-orange-500" placeholder="Confirm password" onChange={(e)=>setConfPassword(e.target.value)} value={confPassword}></input>
            </div>
            <button className={`w-full py-2 font-semibold rounded-lg transition-duration-200 cursor-pointer bg-[#e64323] text-white hover:bg-[#ff4d2d] text-white`} onClick={HandleResetPassword}>Reset Password</button>
            {err?<p className="text-red-500 text-center my-[10px]">*{err}</p>:''}
                    </div>}
            </div>
        </div>
    )
}