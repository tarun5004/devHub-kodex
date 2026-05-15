import z from "zod/v4";
import { zEmail, zString } from "../../core/utils/zod.utils.js";

const emailParamSchema = z.strictObject({
  email: zEmail(),
});

const userSchema = z.strictObject({
  email: zEmail(),
});

const createUserSchema = userSchema.strip();
const updateUserSchema = userSchema.partial().strip();

export {
  createUserSchema,
  emailParamSchema,
  updateUserSchema,
};
