import AppError from "../../../erroHelpers/AppError";
import { IAuthProvider, IUser, Role } from "./user.interface";
import { User } from "./user.model";
import httpStatusCodes from "http-status-codes";
import bcrypt from "bcryptjs";
import { env } from "process";
import { JwtPayload } from "jsonwebtoken";

const createUser = async (payload: Partial<IUser>) => {
  const { email, password, ...rest } = payload;

  const isUserExist = await User.findOne({ email });
  if (isUserExist) {
    throw new AppError(httpStatusCodes.CONFLICT, "User already exists!");
  }

  const hashedPassword = await bcrypt.hash(
    password as string,
    Number(env.BCRYPT_SALT_ROUNDS),
  );

  const authProvider: IAuthProvider = {
    provider: "credentials",
    providerId: email as string,
  };

  const user = await User.create({
    email,
    password: hashedPassword,
    auths: [authProvider],
    ...rest,
  });

  return user;
};

// Update user service
const updateUser = async (
  userId: string,
  payload: Partial<IUser>,
  decodedToken: JwtPayload,
) => {
  const ifUserExist = await User.findById(userId);
  if (!ifUserExist) {
    throw new AppError(httpStatusCodes.NOT_FOUND, "User not found");
  }

  if (payload.role) {
    if (decodedToken.role === Role.USER || decodedToken.role === Role.GUIDE) {
      throw new AppError(
        httpStatusCodes.FORBIDDEN,
        "Only USER and GUIDE roles can be updated",
      );
    }
    if (payload.role === Role.SUPER_ADMIN && decodedToken.role === Role.ADMIN) {
      throw new AppError(
        httpStatusCodes.FORBIDDEN,
        "Only SUPER_ADMIN can be assigned by SUPER_ADMIN",
      );
    }
  }

  if (payload.isActive || payload.isDeleted || payload.isVerified) {
    if (payload.role === Role.SUPER_ADMIN && decodedToken.role === Role.ADMIN) {
      throw new AppError(
        httpStatusCodes.FORBIDDEN,
        "Only SUPER_ADMIN can update status of SUPER_ADMIN",
      );
    }
  }

  if (payload.password) {
    const hashedPassword = await bcrypt.hash(
      payload.password,
      Number(env.BCRYPT_SALT_ROUNDS),
    );
    payload.password = hashedPassword;
  }

  const newUpdatedUser = await User.findByIdAndUpdate(userId, payload, {
    new: true,
    runValidators: true,
  });
  return newUpdatedUser;
};

const getAllUsers = async () => {
  const users = await User.find({});
  const total = await User.countDocuments();
  return {
    data: users,
    meta: {
      total,
    },
  };
};

export const UserServices = {
  createUser,
  getAllUsers,
  updateUser,
};
