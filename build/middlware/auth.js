import dotenv from "dotenv";
dotenv.config({ path: '../../.env' });
export function authMiddleware(req, res, next) {
    const token = req.headers.authorization;
    if (token !==
        `Bearer ${process.env.MCP_TOKEN}`) {
        return res
            .status(401)
            .json({
            message: "Unauthorized"
        });
    }
    next();
}
