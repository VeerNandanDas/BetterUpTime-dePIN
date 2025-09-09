import type { NextFunction, Request, Response } from "express";


export function authMiddleware(req: Request, res: Response, next: NextFunction) {


    const authHeader = req.headers.authorization;


    req.userID = "1"; // Mock user ID for demonstration purposes
    next();
}