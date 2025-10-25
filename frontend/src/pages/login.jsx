import React,{useState} from 'react'
import { FaEye } from "react-icons/fa";
import { IoEyeOffSharp } from "react-icons/io5";
import { FcGoogle } from "react-icons/fc";
import axios from 'axios'
import {useNavigate} from 'react-router-dom'
import {serverUrl} from '../App.jsx'
import { ClipLoader } from "react-spinners";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../../firebase.js"; 
export default function Login() {
    const navigate = useNavigate();
    const primaryColor="#ff4d2d"
    const hoverColor='#e64323'
    const borderColor='gray'
    const bgColor='#ddd'
    const [err,setErr]=useState("")
    const [loading,setLoading]=useState(false)
    // const [fullname,setFullName]=useState("")
    const [email,setEmail]=useState("")
    // const [mobileNo,setMobileNo]=useState("")
    const [password,setPassword]=useState("")
    const[showPassword,setShowPassword]=useState(false)
    // const[role,setRole]=useState("user")
    const HandleLogin=async ()=>{
        try{
            setLoading(true)
            console.log(email,password)
            const result=await axios.post(`${serverUrl}/api/auth/login`,
                {
                    email,password
                },{withCredentials:true}
            )
            console.log(result)
            setLoading(false)
            setErr("")
        }
        catch(err){
            console.log(err)
            setErr(err.response.data.message)
        }
    }
    const HandleGoogleAuth=async()=>{
        const provider=new GoogleAuthProvider()
        const result=await signInWithPopup(auth,provider)
        try{
            const data=await axios.post(`${serverUrl}/api/auth/google-auth`,{
                email:result.user.email,
            },{withCredentials:true})
            console.log(data)
        }
        catch(err){
console.log(`authentication error ${err}`)
        }
    }
    return(
        <div className='min-h-screen flex items-center justify-center p-4 w-full' style={{backgroundColor:bgColor}}>
            <div className={`bg-white rounded-xl shadow-lg w-full max-w-md p-8 border-[1px] border-${borderColor}`} style={{border:`1px solid ${borderColor}`}}>
            <h1 className={`text-3xl font-bold mb-2`} style={{color:primaryColor}}>FoodVilla</h1>
            <p className='text-gray-600 mb-8'>Sign in your account to get started with delicious food deliveries</p>
           
            <div className="mb-4">
                <label htmlFor="email" className="block text-gray-700 font-medium mb-1">Email</label>
                <input type="email" onChange={(e)=>setEmail(e.target.value)} value={email} className="w-full rounded-lg px-3 py-2 focus:outline-none focus:border-orange-500" placeholder="Enter your email" style={{border:`1px solid ${borderColor}`}}></input>
            </div>
           
            <div className="mb-4">
                <label htmlFor="password" className="block text-gray-700 font-medium mb-1">Password</label>
                <div className='relative'>
                <input type={showPassword ? 'text' : 'password'} onChange={(e)=>setPassword(e.target.value)} value={password} className="w-full rounded-lg px-3 py-2 focus:outline-none focus:border-orange-500" placeholder="Enter your password" style={{border:`1px solid ${borderColor}`}}></input>
                <button className='absolute right-3 top-[15px] text-grey-500 cursor-pointer' onClick={()=>setShowPassword(prev=>!prev)}>{!showPassword?<FaEye/>:<IoEyeOffSharp/>}</button>
                </div>
            </div>
            <div className='text-right mb-4 text-[#ff4d2d] font-medium cursor-pointer' onClick={()=>navigate("/forgotPassword")}>Forgot Password?</div>
            <button className={`w-full py-2 font-semibold rounded-lg transition-duration-200 cursor-pointer bg-[#e64323] text-white hover:bg-[#ff4d2d] text-white`} disabled={loading} onClick={HandleLogin}>{loading?<ClipLoader size={20}/>:'Login'}</button>
            {err?<p className="text-red-500 text-center my-[10px]">*{err}</p>:''}
            <button className="w-full mt-4 border-[1px] flex items-center justify-center gap-2 py-2 px-3 rounded-lg transition-duration-200 border-gray-400 cursor-pointer hover:bg-gray-200" onClick={HandleGoogleAuth} size={20}>
                <FcGoogle/>
                <span>Signin with Google</span>
            </button>           
            <p className='text-center mt-2'>Want to create a new account ? <span className='text-[#ff4d2d] cursor-pointer' onClick={()=>navigate('/signup')}>Signup</span></p>
            </div>
        </div>
    )
}