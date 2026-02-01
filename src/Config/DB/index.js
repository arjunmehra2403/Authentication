import mongoose from "mongoose";

export const connectDB=async ()=>{
    try{
        const MONO_URL=process.env.MONGO_URI;
        mongoose.connect(MONO_URL);
        console.log("🎉 MonoDB Connecetd Successfully");""
    }
    catch(error)
    {
        console.log("Failed to Connect Data Base",error);
    }
}