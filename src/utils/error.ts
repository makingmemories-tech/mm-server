import { NextFunction, Request, Response } from "express";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const catchAllErrors = (err: Error, req: Request, res: Response, next: NextFunction) => {
    res.status(500).json({
        message: err?.message || 'Internal Server Error',
    });
}