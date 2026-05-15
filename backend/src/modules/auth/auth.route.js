import { ValidationSource } from "../../constants/validation.constants.js";
import { verifyAuthenticationJWT } from "../../core/middlewares/authentication.middleware.js";
import validate from "../../core/middlewares/validate.middleware";
import createRouter from "../../routes/createRoute.js";
import userController from "../user/user.controller.js";
import authController from "./auth.controller.js";
import {
  changePasswordSchema,
  refreshTokenSchema,
  signInSchema,
  signUpSchema,
} from "./auth.schema.js";

const router = createRouter();

router.post("/sign-up", validate(signUpSchema), authController.signUp);

router.post("/sign-in", validate(signInSchema), authController.signIn);

router.patch(
  "/refresh-token",
  validate(refreshTokenSchema, ValidationSource.COOKIES),
  authController.refreshToken,
);

router.use(verifyAuthenticationJWT);

router.post("/sign-out", authController.signOut);

router.get("/me", userController.getMe);

router.patch(
  "/change-password",
  validate(changePasswordSchema),
  authController.changePassword,
);

export default router;
