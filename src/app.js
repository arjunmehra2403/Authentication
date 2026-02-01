import express from "express";
import cors from "cors";
import helmet from "helmet";
import routes from "./Routes/index.js";
import cookieParser from "cookie-parser";
import morgan from "morgan";
const app= express();

//Middle Wares
app.use(cors())
app.use(helmet());
app.use(express.json());
app.use(cookieParser());
app.use(morgan("dev"))


//Routes
app.use("/api/v1", routes);


//Default Route
app.get("/",(req,res)=>{
    res.send("API is Working Perfectly");
})

export default app;