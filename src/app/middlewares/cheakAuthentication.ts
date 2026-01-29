import { NextFunction, Request, Response } from "express";
import AppError from "../../erroHelpers/AppError";
import { verifyToken } from "../utils/jwt";
import { envVars } from "../config/env";
import { JwtPayload } from "jsonwebtoken";

export const cheakAuthentication =
  (...authRoles: string[]) =>
  async (req: Request, res: Response, next: NextFunction) => {
    // console.log("Allowed Roles:", authRoles);

    try {
      const accessToken = req.headers.authorization;

      if (!accessToken) {
        throw new AppError(403, "No token provided");
      }

      const verifiedToken = verifyToken(
        accessToken,
        envVars.JWT_ACCESS_SECRET,
      ) as JwtPayload;

      // console.log("User Role from Token:", verifiedToken?.role);
      if (!authRoles.includes(verifiedToken.role)) {
        throw new AppError(403, "You are not permitted to view this route");
      }

      req.user = verifiedToken;

      next();
    } catch (error) {
      next(error);
    }
  };
