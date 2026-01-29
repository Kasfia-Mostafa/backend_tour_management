/* eslint-disable @typescript-eslint/no-unused-vars */
import { NextFunction, Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponce";
import HttpStatusCodes from "http-status-codes";
import { AuthService } from "./auth.service";

const credintialsLogin = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const loginInfo = await AuthService.credintialsLogin(req.body);

    sendResponse(res, {
      success: true,
      statusCode: HttpStatusCodes.OK,
      message: "User Logged In Successfully",
      data: loginInfo,
    });
  },
);




export const AuthControllers = {
  credintialsLogin,
};
