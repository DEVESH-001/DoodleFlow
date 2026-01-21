import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import { JWT_SECRET } from "@repo/backend-common/config";

export function middleware(req: Request, res: Response, next: NextFunction) {
  // check if token is present
  const token = req.headers["authorization"] ?? ""; // if token is not present, set it to empty string
  // check if token is valid
  const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;
  if (decoded) {
    
    req.userId = decoded.userId as string;

    next();
  } else {
    res.status(401).send("unauthorized");
  }
}
