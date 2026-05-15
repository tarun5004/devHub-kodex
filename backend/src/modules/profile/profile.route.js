import { verifyAuthenticationJWT } from "../../core/middlewares/authentication.middleware.js";
import validate from "../../core/middlewares/validate.middleware.js";
import createRouter from "../../routes/createRoute.js";
import profileController from "./profile.controller.js";
import { createProfileSchema, updateProfileSchema } from "./profile.schema.js";

const router = createRouter();

router.use(verifyAuthenticationJWT);

router.get("/", profileController.getProfileByUserId);

router.post(
  "/",
  validate(createProfileSchema),
  profileController.createProfile,
);

router.patch("/", validate(updateProfileSchema));

export default router;
