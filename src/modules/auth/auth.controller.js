import ApiResponse from "../../core/http/api.response.js";
import asyncHandler from "../../core/middlewares/asyncHandler.middleware.js";
import {
  clearAuthCookies,
  setAuthCookies,
} from "../../core/utils/cookie.utils.js";
import { AuthService } from "./auth.service.js";

class AuthController {
  #authService;
  constructor(service = new AuthService()) {
    this.#authService = service;
  }

  signUp = asyncHandler(async (req, res) => {
    const data = req.body;

    const user = await this.#authService.signUp(data);

    return ApiResponse.created(user, "User registered successfully.").send(res);
  });

  signIn = asyncHandler(async (req, res) => {
    const data = req.body;
    const user = await this.#authService.signIn(data);

    setAuthCookies(res, user.accessToken, user.refreshToken);

    return ApiResponse.ok(user, "User signed in successfully.").send(res);
  });

  signOut = asyncHandler(async (req, res) => {
    const userId = req.user.id;

    await this.#authService.signOut(userId);
    clearAuthCookies(res);

    return ApiResponse.ok(null, "User signed out successfully.").send(res);
  });

  refreshToken = asyncHandler(async (req, res) => {
    const userId = req.user.id;
    const refreshToken = req.cookies.refreshToken;

    const tokens = await this.#authService.refreshTokens(userId, refreshToken);

    setAuthCookies(res, tokens.accessToken, tokens.refreshToken);

    return ApiResponse.ok(tokens, "Token refreshed successfully.").send(res);
  });

  changePassword = asyncHandler(async (req, res) => {
    const userId = req.user.id;
    const data = req.body;

    await this.#authService.changePassword(userId, data);

    return ApiResponse.ok(null, "Password changed successfully.").send(res);
  });
}

export default new AuthController();
