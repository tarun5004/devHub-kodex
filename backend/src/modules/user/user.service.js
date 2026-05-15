import ApiError from "../../core/http/api.error.js";
import { UserRepository } from "./user.repository.js";

class UserService {
  #userRepo;

  constructor(prisma) {
    this.#userRepo = new UserRepository(prisma);
  }

  async getAll() {
    return await this.#userRepo.findAll();
  }

  async getById(id) {
    const user = await this.#userRepo.findById(id);

    if (!user) {
      throw ApiError.notFound("User not found.");
    }

    return user;
  }

  async findById(id) {
    return await this.#userRepo.findById(id);
  }

  async getByEmail(email) {
    const user = await this.#userRepo.findByEmail(email);

    if (!user) {
      throw ApiError.notFound("User not found.");
    }

    return user;
  }

  async findByEmail(email) {
    return await this.#userRepo.findByEmail(email);
  }

  async getMe(id) {
    const user = await this.#userRepo.findMe(id);

    if (!user) {
      throw ApiError.notFound("User not found");
    }

    return user;
  }

  async create(data) {
    const existingUser = await this.#userRepo.findByEmail(data.email);

    if (existingUser) {
      throw ApiError.conflict("Email already exists. Please try again later.");
    }

    const user = await this.#userRepo.create(data);

    if (!user) {
      throw ApiError.internalServerError(
        "Failed to create user. Please try again later.",
      );
    }

    return user;
  }

  async update(id, data) {
    await this.getById(id);

    const user = await this.#userRepo.update(id, data);

    if (!user) {
      throw ApiError.internalServerError(
        "Failed to update user. Please try again later.",
      );
    }

    return user;
  }

  async delete(id) {
    await this.getById(id);

    const user = await this.#userRepo.delete(id);

    if (!user) {
      throw ApiError.internalServerError(
        "Failed to delete user. Please try again later.",
      );
    }

    return user;
  }
}

export { UserService };
