import z from "zod/v4";
import {
  zEmail,
  zPassword,
  zString,
  zToken,
} from "../../core/utils/zod.utils.js";

const signUpSchema = z
  .strictObject({
    user: z.strictObject({
      email: zEmail(),
    }),
    profile: z.strictObject({
      fullName: zString("Full name"),
    }),
    account: z.strictObject({
      password: zPassword(),
    }),
  })
  .strip();

const signInSchema = z
  .strictObject({
    user: z.strictObject({
      email: zEmail(),
    }),
    account: z.strictObject({
      password: zPassword(),
    }),
  })
  .strip();

const refreshTokenSchema = z
  .strictObject({
    refreshToken: zToken("Refresh token"),
  })
  .strip();

const changePasswordSchema = z
  .strictObject({
    currentPassword: zPassword("Current password"),
    newPassword: zPassword("New password"),
  })
  .strip()
  .refine((data) => data.currentPassword !== data.newPassword, {
    message: "New password must be different from current password",
  });

export { signUpSchema, signInSchema, refreshTokenSchema, changePasswordSchema };
