//Server Start From here
import dotenv from "dotenv";
import app from "./src/app.js";
import { connectDB } from "./src/Config/DB/index.js";
dotenv.config();
//Data Base Connect here
connectDB();

const port= process.env.PORT || 4040;
app.listen(port,()=>{
    console.log(`🚀Server is running at port ${port}`);
})