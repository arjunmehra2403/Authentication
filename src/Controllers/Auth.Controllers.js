import User from "../Models/Auth.Models.js";
import bcrypt from "bcrypt";
import { generateAccessToken, generateRefreshToken } from "../Utils/Token.js";
export const Signup = async (req, res) => {
    try {
        const { username, email, password } = req.body;
        //Validation
        if (!username || !email || !password) {
            return res.status(400)
                .json({
                    message: "username, email and password are required",
                    success: false,
                })
        }
        //Check if user exist or not
        const user = await User.findOne({ email });
        //Check if user Exist
        if (user) {
            return res.status(409)
                .json({
                    message: "User Already Exist",
                    success: false,
                })
        }
        //If Not Exist hash the password
        const hashPassword = await bcrypt.hash(password, 10);
        const createUser = await User.create({
            username,
            email,
            password: hashPassword,
        })
        return res.status(201)
            .json({
                message: "User Create Successfully",
                success: true,
            })
    }
    catch (error) {
        console.log(error);
        return res.status(500)
            .json({
                message: "Internal Server Error",
                success: false,
            })
    }

}

export const Login = async (req, res) => {
    try {
        const { email, password } = req.body;
        //Validation
        if (!email || !password) {
            return res.status(400)
                .json({
                    message: "Email and password are required",
                    success: false,
                })
        }
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401)
                .json({
                    message: "User Not Found",
                    success: false,
                })
        }
        const comparePassword = await bcrypt.compare(password, user.password);
        if (!comparePassword) {
            return res.status(409)
                .json({
                    message: "Password is incorrect",
                    success: false,
                })
        }
        //Token
        const accessToken = generateAccessToken(user);
        const refreshToken = generateRefreshToken(user);

        //Send Token in cookies
        res.cookie("accessToken", accessToken, {
            httpOnly: true,
            sameSite: "strict",
            maxAge: 15 * 60 * 1000, //15 min
        });

        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        });
        return res.status(200)
            .json({
                message: "Login Successfully",
                success: true,
            })
    }
    catch (error) {
        console.log(error);
        return res.status(500)
            .json({
                message: "Internal Server Error",
                success: false,
            })
    }
}

export const Profile = async (req, res) => {
    try {
        const userId = req.user.userId;
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({
                message: "User not found",
                success: false,
            });
        }
        return res.status(200).json({
            message: "Profile fetched successfully",
            success: true,
            data: user,
        });
    }
    catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal Server Error",
            success: false,
        });
    }
}

export const Logout = async (req, res) => {
    try {
        res.clearCookie("accessToken", {
            httpOnly: true,
            sameSite: "strict",
        });

        res.clearCookie("refreshToken", {
            httpOnly: true,
            sameSite: "strict",
        });

        return res.status(200).json({
            message: "Logout successful",
            success: true,
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal Server Error",
            success: false,
        });
    }
};
