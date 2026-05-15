import {
  cookieAccessOptions,
  cookieRefreshOptions,
} from "../../config/cookie.config.js";
import { FRONTEND_URL } from "../../config/env.config.js";

const setAuthCookies = (res, accessToken, refreshToken) => {
  res.cookie("accessToken", accessToken, cookieAccessOptions);
  res.cookie("refreshToken", refreshToken, cookieRefreshOptions);
};

const clearAuthCookies = (res) => {
  res.clearCookie("accessToken", cookieAccessOptions);
  res.clearCookie("refreshToken", cookieRefreshOptions);
};

export { clearAuthCookies, setAuthCookies };
