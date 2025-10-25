import React,{useState} from 'react'
import { FaEye } from "react-icons/fa";
import { IoEyeOffSharp } from "react-icons/io5";
import { FcGoogle } from "react-icons/fc";
import axios from 'axios'
import {serverUrl} from '../App.jsx'
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../../firebase.js"; 
import { ClipLoader } from "react-spinners";
import {useNavigate} from 'react-router-dom'
export default function Signup() {
    const primaryColor="#ff4d2d"
    const hoverColor='#e64323'
    const borderColor='gray'
    const bgColor='#ddd'
    const [fullname,setFullName]=useState("")
    const [email,setEmail]=useState("")
    const [mobileNo,setMobileNo]=useState("")
    const [password,setPassword]=useState("")
    const[showPassword,setShowPassword]=useState(false)
    const[role,setRole]=useState("user")
    const [err,setErr]=useState("")
    const navigate=useNavigate()
    const [loading,setLoading]=useState(false)
    const HandleSignup=async ()=>{
        try{
            setLoading(true)
            console.log(fullname,email,password,mobileNo,role)
            const result=await axios.post(`${serverUrl}/api/auth/signup`,
                {
                    fullname,email,password,mobileNo,role
                },{withCredentials:true}
            )
            console.log(result)
            setErr("")
            setLoading(false)
        }
        catch(err){
            console.log(err)
            setErr(err.response.data.message)
        }
    }
    const HandleGoogleAuth=async()=>{
        if(!mobileNo)
            return setErr("Mobile number is required")
        const provider=new GoogleAuthProvider()
        const result=await signInWithPopup(auth,provider)
        console.log(result)
        try{
            const data=await axios.post(`${serverUrl}/api/auth/google-auth`,{
                fullname:result.user.displayName,
                email:result.user.email,
                role,
                mobileNo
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
            <p className='text-gray-600 mb-8'>Create your account to get started with delicious food deliveries</p>
            <div className="mb-4">
                <label htmlFor="fullname" className="block text-gray-700 font-medium mb-1">Fullname</label>
                <input type="text" className="w-full rounded-lg px-3 py-2 focus:outline-none focus:border-orange-500" placeholder="Enter your fullname" onChange={(e)=>setFullName(e.target.value)} value={fullname} style={{border:`1px solid ${borderColor}`}}></input>
            </div>
            <div className="mb-4">
                <label htmlFor="email" className="block text-gray-700 font-medium mb-1">Email</label>
                <input type="email" onChange={(e)=>setEmail(e.target.value)} value={email} className="w-full rounded-lg px-3 py-2 focus:outline-none focus:border-orange-500" placeholder="Enter your email" style={{border:`1px solid ${borderColor}`}}></input>
            </div>
            <div className="mb-4">
                <label htmlFor="mobileNo" className="block text-gray-700 font-medium mb-1">Mobile no.</label>
                <input type="number" onChange={(e)=>setMobileNo(e.target.value)} value={mobileNo} className="w-full rounded-lg px-3 py-2 focus:outline-none focus:border-orange-500" placeholder="Enter your mobile number" style={{border:`1px solid ${borderColor}`}}></input>
            </div>
            <div className="mb-4">
                <label htmlFor="password" className="block text-gray-700 font-medium mb-1">Password</label>
                <div className='relative'>
                <input type={showPassword ? 'text' : 'password'} onChange={(e)=>setPassword(e.target.value)} value={password} className="w-full rounded-lg px-3 py-2 focus:outline-none focus:border-orange-500" placeholder="Enter your password" style={{border:`1px solid ${borderColor}`}}></input>
                <button className='absolute right-3 top-[15px] text-grey-500 cursor-pointer' onClick={()=>setShowPassword(prev=>!prev)}>{!showPassword?<FaEye/>:<IoEyeOffSharp/>}</button>
                </div>
            </div>
            <div className="mb-4">
                <label htmlFor="role" className="block text-gray-700 font-medium mb-1">Role</label>
                <div className='flex gap-2'>
                {['user','owner','deliveryBoy'].map((r)=>(
                    <button className="flex-1 border-[1px] rounded-lg px-3 py-2 text-center font-medium cursor-pointer transition-colors"
                    onClick={()=>setRole(r)}
                    style={role===r ? {backgroundColor:primaryColor,color:'white'}:{border:`1px solid ${borderColor}`,color:'#333'}}>
                        {r}
                        </button>
                ))}
                </div>
            </div>
            <button className={`w-full py-2 font-semibold rounded-lg transition-duration-200 cursor-pointer bg-[#e64323] text-white hover:bg-[#ff4d2d] text-white`} disabled={loading}onClick={HandleSignup}>{loading?<ClipLoader size={20}/>:'Signup'}</button>
            {err?<p className="text-red-500 text-center my-[10px]">*{err}</p>:''}
            <button className="w-full mt-4 border-[1px] flex items-center justify-center gap-2 py-2 px-3 rounded-lg transition-duration-200 border-gray-400 cursor-pointer hover:bg-gray-200" onClick={HandleGoogleAuth} size={20}>
                <FcGoogle/>
                <span>Signup with Google</span>
            </button>
            <p className='text-center mt-2'>Already have a account ? <span className='text-[#ff4d2d] cursor-pointer' onClick={()=>navigate('/login')}>Login</span></p>
            </div>
        </div>
    )
}