import ApiResponse from "../../core/http/api.response.js";
import asyncHandler from "../../core/middlewares/asyncHandler.middleware.js";
import { AccountService } from "./account.service.js";

class AccountController {
  #accountService;
  constructor(service = new AccountService()) {
    this.#accountService = service;
  }

  getAccountByUserId = asyncHandler(async (req, res) => {
    const userId = req.user.id;

    const account = await this.#accountService.getByUserId(userId);

    return ApiResponse.ok(account, "Account retrieved successfully").send(res);
  });

  createAccount = asyncHandler(async (req, res) => {
    const userId = req.user.id;
    const data = req.body;

    const account = await this.#accountService.createAccount(userId, data);

    return ApiResponse.created(account, "Account created successfully").send(
      res,
    );
  });

  updateAccount = asyncHandler(async (req, res) => {
    const userId = req.user.id;
    const data = req.body;

    const account = await this.#accountService.updateAccount(userId, data);

    return ApiResponse.ok(account, "Account updated successfully").send(res);
  });

  deleteAccount = asyncHandler(async (req, res) => {
    const userId = req.user.id;

    await this.#accountService.deleteAccount(userId);

    return ApiResponse.noContent("Account deleted successfully").send(res);
  });
}

export default new AccountController();
