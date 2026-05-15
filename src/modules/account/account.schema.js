import z from "zod/v4";
import {
  zDate,
  zNumber,
  zPassword,
  zToken,
} from "../../core/utils/zod.utils.js";

const accountSchema = z.strictObject({
  password: zPassword("Password"),
  lastLoginAt: zDate("Last Login At").optional(),
});

const createAccountSchema = accountSchema();
const updateAccountSchema = accountSchema.partial().strip();

export { createAccountSchema, updateAccountSchema };
