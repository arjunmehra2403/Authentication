import express from "express";
import { Login, Logout, Profile, Signup } from "../Controllers/Auth.Controllers.js";
import { authMiddleware } from "../Middlewares/Auth.Middlewares.js";
const routes= express.Router();

//Auth Route
routes.post("/login",Login);
routes.post("/signup",Signup);
routes.get("/profile",authMiddleware,Profile);
routes.post("/logout",Logout);


export default routes;

