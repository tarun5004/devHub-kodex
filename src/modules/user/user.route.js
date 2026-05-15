import { ValidationSource } from "../../constants/validation.constants.js";
import { verifyAuthenticationJWT } from "../../core/middlewares/authentication.middleware.js";
import validate from "../../core/middlewares/validate.middleware.js";
import { idParamSchema } from "../../core/schemas/uuid.schema.js";
import createRouter from "../../routes/createRoute.js";
import userController from "./user.controller.js";
import {
  createUserSchema,
  emailParamSchema,
  updateUserSchema,
} from "./user.schema.js";

const router = createRouter();

router.use(verifyAuthenticationJWT);

router.get("/me", userController.getMe);

router.get("/", userController.getAllUsers);

router.get(
  "/email/:email",
  validate(emailParamSchema, ValidationSource.PARAMS),
  userController.getUserByEmail,
);

router.get(
  "/:id",
  validate(idParamSchema, ValidationSource.PARAMS),
  userController.getUserById,
);

router.patch(
  "/:id",
  validate(idParamSchema, ValidationSource.PARAMS),
  validate(updateUserSchema),
  userController.updateUser,
);

router.delete(
  "/:id",
  validate(idParamSchema, ValidationSource.PARAMS),
  userController.deleteUser,
);

export default router;
