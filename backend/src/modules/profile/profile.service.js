import ApiError from "../../core/http/api.error.js";
import { ProfileRepository } from "./profile.repository.js";

class ProfileService {
  #profileRepo;

  constructor(prisma) {
    this.#profileRepo = new ProfileRepository(prisma);
  }

  async getProfileByUserId(userId) {
    const profile = await this.#profileRepo.findByUserId(userId);

    if (!profile) {
      throw ApiError.notFound("Profile not found");
    }

    return profile;
  }

  async findProfileByUserId(userId) {
    return await this.#profileRepo.findByUserId(userId);
  }

  async createProfile(userId, data) {
    const existingProfile = await this.#profileRepo.findByUserId(userId);

    if (existingProfile) {
      throw ApiError.conflict("Profile already exists");
    }

    const profile = await this.#profileRepo.create(userId, data);

    if (!profile) {
      throw ApiError.internalServerError("Failed to create profile");
    }

    return profile;
  }

  async updateProfile(userId, data) {
    await this.getProfileByUserId(userId);

    const profile = await this.#profileRepo.update(userId, data);

    if (!profile) {
      throw ApiError.internalServerError("Failed to update profile");
    }

    return profile;
  }
}

export { ProfileService };
