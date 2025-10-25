import mongoose from 'mongoose'
import dotenv from 'dotenv'
dotenv.config()
const ConnectDb=async()=>{
try {
await mongoose.connect(process.env.MONGODB_URL)
console.log("mongodb connected successfully")
}
catch(err){
console.log("Connection failed: "+err.message)
}
}
export default ConnectDb