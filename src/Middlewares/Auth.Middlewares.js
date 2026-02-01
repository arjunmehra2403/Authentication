import jwt from "jsonwebtoken";

export const authMiddleware = (req, res, next) => {
    try {
        const token = req.cookies.accessToken;
        if (!token) {
            return res.status(401).json({
                message: "Unauthorized - Token missing",
                success: false,
            });
        }
        const decoded = jwt.verify(token,process.env.ACCESS_TOKEN_SECRET);
        //Attach userId to token
        req.user = decoded;

        next();
    }
    catch (error) {
        console.log(error);
        return res.status(401).json({
            message: "Unauthorized - Invalid or expired token",
            success: false,
        });
    }
}