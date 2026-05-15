import validate from "../../core/middlewares/validate.middleware.js";
import createRouter from "../../routes/createRoute.js";
import accountController from "./account.controller.js";
import { createAccountSchema, updateAccountSchema } from "./account.schema.js";

const router = createRouter();

router.get("/", accountController.getAccountByUserId);

router.post(
  "/",
  validate(createAccountSchema),
  accountController.createAccount,
);

router.patch(
  "/",
  validate(updateAccountSchema),
  accountController.updateAccount,
);

router.delete("/", accountController.deleteAccount);

export default router;
