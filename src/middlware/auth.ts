import { Request, Response, NextFunction } from "express";
import dotenv from "dotenv";
dotenv.config({path:'../../.env'});

export function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
) {

  const token =
    req.headers.authorization;

  if (
    token !==
    `Bearer ${process.env.MCP_TOKEN}`
  ) {
    return res
      .status(401)
      .json({
        message: "Unauthorized"
      });
  }

  next();
}
