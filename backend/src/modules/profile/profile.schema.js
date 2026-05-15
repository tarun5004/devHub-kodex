import z from "zod/v4";
import { zArray, zString, zUrl } from "../../core/utils/zod.utils.js";

const profileSchema = z.strictObject({
  fullName: zString(),
  avatar: zUrl().optional(),
  banner: zUrl().optional(),
  bio: zString().optional(),
  about: zString().optional(),
  skills: zArray(zString()).optional(),
});

const createProfileSchema = profileSchema;
const updateProfileSchema = profileSchema.partial().strip();

export { createProfileSchema, updateProfileSchema };
