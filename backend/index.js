import express from 'express'
import dotenv from 'dotenv'
import ConnectDb from './config/db.js'
import authRouter from './routes/authRoutes.js'
import CookieParser from 'cookie-parser'
import cors from 'cors'
const app=express()
dotenv.config()
app.use(express.json())
app.use(CookieParser())
app.use(cors({
    origin:["http://localhost:5173","http://localhost:4002"],
    credentials:true
}))
app.use('/api/auth',authRouter)
const port=process.env.PORT
app.listen(port,()=>{
    ConnectDb();
    console.log(`Server is running at port ${port}`)
})