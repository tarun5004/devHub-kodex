import z from "zod/v4";
import { zEmail, zPassword, zString } from "@/shared/utils/zod.utils";

const signUpSchema = z.object({
  fullName: zString("Full name"),
  email: zEmail(),
  password: zPassword(),
});

export { signUpSchema };
