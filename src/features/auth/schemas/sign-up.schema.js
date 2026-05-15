import z from "zod/v4";
import { zEmail, zPassword, zString } from "@/shared/utils/zod.utils";

const signUpSchema = z
  .object({
    fullName: zString("Full name"),
    email: zEmail(),
    password: zPassword(),
    confirmPassword: zPassword(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export { signUpSchema };
