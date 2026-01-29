import AppError from "../../../erroHelpers/AppError";
import { IUser } from "../users/user.interface";
import { User } from "../users/user.model";
import httpStatusCodes from "http-status-codes";
import bcrypt from "bcryptjs";
import { generateToken } from "../../utils/jwt";
import { envVars } from "../../config/env";

const credintialsLogin = async (payload: Partial<IUser>) => {
  const { email, password } = payload;

  if (!email || !password) {
    throw new AppError(
      httpStatusCodes.BAD_REQUEST,
      "Email and password are required",
    );
  }

  const isUserExist = await User.findOne({ email });
  if (!isUserExist) {
    throw new AppError(httpStatusCodes.CONFLICT, "Email does not exist!");
  }

  const isPasswordMatch = await bcrypt.compare(
    password as string,
    isUserExist.password as string,
  );
  if (!isPasswordMatch) {
    throw new AppError(httpStatusCodes.UNAUTHORIZED, "Password is incorrect!");
  }

  // Generate JWT token
  const jwtPayload = {
    userId: isUserExist._id,
    email: isUserExist.email,
    role: isUserExist.role,
  };

  const accessToken = generateToken(
    jwtPayload,
    envVars.JWT_ACCESS_SECRET as string,
    envVars.JWT_ACCESS_EXPIRES_IN as string,
  );

  return { accessToken };
};

export const AuthService = {
  credintialsLogin,
};
