import type { Request, Response } from "express";

export const errorMiddleware = (err: Error, req: Request, res: Response) => {
    res.status(500).json({ message: "Internal Server Error" });   
}