import type { NextFunction, Request, Response } from "express";


export function authMiddleware(req: Request, res: Response, next: NextFunction) {


    req.userID = "1"; // Mock user ID for demonstration purposes
    next();
}