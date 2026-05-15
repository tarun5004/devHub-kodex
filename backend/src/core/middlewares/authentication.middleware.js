import { TOKEN_TYPE } from "../../constants/security.constants.js";
import { UserService } from "../../modules/user/user.service.js";
import prismaConnection from "../db/prisma.connection.js";
import { createServices } from "../factories/service.factory.js";
import ApiError from "../http/api.error.js";
import { clearAuthCookies } from "../utils/cookie.utils.js";
import { verifyToken } from "../utils/token.utils.js";
import asyncHandler from "./asyncHandler.middleware.js";

export const verifyAuthenticationJWT = asyncHandler(async (req, res, next) => {
  const authHeader = req.headers?.authorization || "";
  const token = req.cookies?.accessToken || authHeader.replace("Bearer ", "");

  if (!token) {
    throw ApiError.unauthorized("Unauthorized Request, Please Try Again Later");
  }

  let decodedToken;

  try {
    decodedToken = verifyToken(token, TOKEN_TYPE.ACCESS);
  } catch {
    clearAuthCookies(res);
    throw ApiError.unauthorized("Unauthorized Request, Please Try Again Later");
  }

  const { id: userId, tokenVersion } = decodedToken;

  await prismaConnection.transaction(async (prisma) => {
    const { userService, accountService } = createServices(prisma);

    const user = await userService.findById(userId);

    if (!user) {
      clearAuthCookies(res);
      throw ApiError.unauthorized(
        "Unauthorized Request, Please Try Again Later",
      );
    }

    const account = await accountService.getAuthDataByUserId(userId);

    if (new Date(account.refreshTokenExpiresAt) < new Date()) {
      clearAuthCookies(res);
      throw ApiError.unauthorized("Session expired, please log in again");
    }

    if (account.tokenVersion !== tokenVersion) {
      clearAuthCookies(res);
      throw ApiError.unauthorized("Session invalidated, please log in again");
    }

    req.user = user;
  });

  next();
});
