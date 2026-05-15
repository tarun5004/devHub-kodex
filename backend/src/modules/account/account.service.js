import ApiError from "../../core/http/api.error.js";
import { hashValue } from "../../core/security/hash.security";
import { AccountRepository } from "./account.repository.js";

class AccountService {
  #accountRepo;

  constructor(prisma) {
    this.#accountRepo = new AccountRepository(prisma);
  }

  async findByUserId(userId) {
    return await this.#accountRepo.findByUserId(userId);
  }

  async getByUserId(userId) {
    const account = await this.findByUserId(userId);

    if (!account) {
      throw ApiError.notFound("Account not found");
    }

    return account;
  }

  async getCredentialsByUserId(userId) {
    const account = await this.#accountRepo.findCredentialsByUserId(userId);

    if (!account) {
      throw ApiError.notFound("Account not found");
    }

    return account;
  }

  async findCredentialsByUserId(userId) {
    return await this.#accountRepo.findCredentialsByUserId(userId);
  }

  async getAuthDataByUserId(userId) {
    const account = await this.#accountRepo.findAuthDataByUserId(userId);

    if (!account) {
      throw ApiError.notFound("Account not found");
    }

    return account;
  }

  async createAccount(userId, data) {
    const existingAccount = await this.findByUserId(userId);

    if (existingAccount) {
      throw ApiError.conflict(
        "Account already exists, Please try again later.",
      );
    }

    const hashedPassword = await hashValue(data.password);
    data.password = hashedPassword;

    const account = await this.#accountRepo.create(userId, data);

    if (!account) {
      throw ApiError.internalServerError(
        "Failed to create account, Please try again later.",
      );
    }

    return account;
  }

  async updateAccount(userId, data) {
    await this.getByUserId(userId);

    if (data.password) {
      const hashedPassword = await hashValue(data.password);
      data.password = hashedPassword;
    }

    const account = await this.#accountRepo.update(userId, data);

    if (!account) {
      throw ApiError.internalServerError(
        "Failed to update account, Please try again later.",
      );
    }

    return account;
  }

  async deleteAccount(userId) {
    await this.getByUserId(userId);

    const account = await this.#accountRepo.delete(userId);

    if (!account) {
      throw ApiError.internalServerError(
        "Failed to delete account, Please try again later.",
      );
    }

    return account;
  }
}

export { AccountService };
