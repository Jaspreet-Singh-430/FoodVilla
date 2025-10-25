import { useState } from 'react'
import {Routes,Route} from 'react-router-dom'
import './App.css'
// import Counter from '../counter.jsx'
import Refer from '../ref.jsx'
import Signup from './pages/signup.jsx'
import Login from './pages/login.jsx'
import ForgotPassword from './pages/ForgotPassword.jsx'
export const serverUrl='http://localhost:3004'
function App() {
  
  return (  
    <Routes>    
      <Route path="/" element={<Login/>}></Route>
    <Route path="signup" element={<Signup/>}></Route>
    <Route path="login" element={<Login/>}></Route>
    <Route path="forgotPassword" element={<ForgotPassword/>}></Route>
    </Routes>
    
  )
}

export default App
