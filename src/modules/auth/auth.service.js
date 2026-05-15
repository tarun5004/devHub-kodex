import { TOKEN_TYPE } from "../../constants/security.constants.js";
import prismaConnection from "../../core/db/prisma.connection.js";
import { createServices } from "../../core/factories/service.factory.js";
import ApiError from "../../core/http/api.error.js";
import {
  compareHash,
  hashToken,
  hashValue,
} from "../../core/security/hash.security";
import { generateTokens, verifyToken } from "../../core/utils/token.utils.js";

class AuthService {

  async signUp(data) {
    return await prismaConnection.transaction(async (prisma) => {
      const { userService, accountService, profileService } =
        createServices(prisma);

      const existingUser = await userService.findByEmail(data.user.email);

      if (existingUser) {
        throw ApiError.conflict(
          "Email already exists. Please try again later.",
        );
      }

      const user = await userService.create(data.user);
      const account = await accountService.createAccount(user.id, data.account);
      const profile = await profileService.createProfile(user.id, data.profile);

      return { user, account, profile };
    });
  }

  async signIn(data) {
    return await prismaConnection.transaction(async (prisma) => {
      const { userService, accountService } = createServices(prisma);

      const existingUser = await userService.findByEmail(data.user.email);

      if (!existingUser) {
        throw ApiError.unauthorized(
          "Invalid credentials, Please try again later or different provider",
        );
      }

      const existingAccount = await accountService.getCredentialsByUserId(
        existingUser.id,
      );

      if (!existingAccount) {
        throw ApiError.unauthorized(
          "Invalid credentials, Please try again later or different provider",
        );
      }

      const isPasswordValid = await compareHash(
        data.account.password,
        existingAccount.password,
      );

      if (!isPasswordValid) {
        throw ApiError.unauthorized(
          "Invalid credentials, Please try again later or different provider",
        );
      }

      const nextTokenVersion = existingAccount.tokenVersion + 1;

      const {
        accessToken,
        refreshToken,
        hashedRefreshToken,
        refreshTokenExpiresAt,
      } = generateTokens({
        id: existingUser.id,
        tokenVersion: nextTokenVersion,
      });

      const account = await accountService.updateAccount(existingUser.id, {
        refreshToken: hashedRefreshToken,
        refreshTokenExpiresAt,
        lastLoginAt: new Date(),
        tokenVersion: nextTokenVersion,
      });

      return {
        user: {
          existingUser,
          account,
        },
        accessToken,
        refreshToken,
      };
    });
  }

  async signOut(userId) {
    return await prismaConnection.transaction(async (prisma) => {
      const { userService, accountService } = createServices(prisma);

      await userService.getById(userId);
      const existingAccount =
        await accountService.getCredentialsByUserId(userId);
      await accountService.updateAccount(userId, {
        refreshToken: null,
        refreshTokenExpiresAt: null,
        tokenVersion: existingAccount.tokenVersion + 1,
      });

      return true;
    });
  }

  async refreshTokens(refreshToken) {
    const decodedToken = verifyToken(refreshToken, TOKEN_TYPE.REFRESH);

    if (!decodedToken || !decodedToken.id) {
      throw ApiError.unauthorized(
        "Invalid refresh token. Please sign in again.",
      );
    }

    const userId = decodedToken.id;

    return await prismaConnection.transaction(async (prisma) => {
      const { userService, accountService } = createServices(prisma);

      const existingAccount =
        await accountService.getCredentialsByUserId(userId);

      if (!existingAccount || !existingAccount.refreshToken) {
        throw ApiError.unauthorized(
          "No active session found. Please sign in again.",
        );
      }

      if (Number(existingAccount.refreshTokenExpiresAt) < Date.now()) {
        throw ApiError.unauthorized(
          "Refresh token has expired. Please sign in again.",
        );
      }

      if (decodedToken.tokenVersion !== existingAccount.tokenVersion) {
        throw ApiError.unauthorized(
          "Invalid refresh token. Please sign in again.",
        );
      }

      if (hashToken(refreshToken) !== existingAccount.refreshToken) {
        throw ApiError.unauthorized(
          "Invalid refresh token. Please sign in again.",
        );
      }

      const {
        accessToken,
        refreshToken: newRefreshToken,
        hashedRefreshToken,
        refreshTokenExpiresAt,
      } = generateTokens({
        id: userId,
        tokenVersion: existingAccount.tokenVersion,
      });

      const account = await accountService.updateAccount(userId, {
        refreshToken: hashedRefreshToken,
        refreshTokenExpiresAt,
      });

      if (!account) {
        throw ApiError.unauthorized(
          "Failed to refresh tokens. Please sign in again.",
        );
      }

      const fullUser = await userService.getById(userId);

      return {
        user: fullUser,
        accessToken,
        refreshToken: newRefreshToken,
      };
    });
  }

  changePassword = async (userId, data) => {
    return await prismaConnection.transaction(async (prisma) => {
      const { userService, accountService } = createServices(prisma);

      await userService.getById(userId);
      const existingAccount =
        await accountService.getCredentialsByUserId(userId);

      const isCurrentPasswordValid = await compareHash(
        data.currentPassword,
        existingAccount.password,
      );

      if (!isCurrentPasswordValid) {
        throw ApiError.unauthorized(
          "Current password is incorrect. Please try again.",
        );
      }

      if (data.currentPassword === data.newPassword) {
        throw ApiError.badRequest(
          "New password must be different from current password.",
        );
      }

      const hashedNewPassword = await hashValue(data.newPassword);

      await accountService.updateAccount(userId, {
        password: hashedNewPassword,
        tokenVersion: existingAccount.tokenVersion + 1,
      });

      return true;
    });
  };
}

export { AuthService };
