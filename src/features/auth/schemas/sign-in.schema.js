import { zEmail, zPassword } from "@/shared/utils/zod.utils";
import { z } from "zod/v4";

const signInSchema = z.object({
  email: zEmail(),
  password: zPassword(),
});

export { signInSchema };
