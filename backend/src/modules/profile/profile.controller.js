import ApiResponse from "../../core/http/api.response.js";
import asyncHandler from "../../core/middlewares/asyncHandler.middleware.js";
import { ProfileService } from "./profile.service.js";

class ProfileController {
  #profileService;

  constructor(service = new ProfileService()) {
    this.#profileService = service;
  }

  getProfileByUserId = asyncHandler(async (req, res) => {
    const userId = req.user.id;

    const profile = await this.#profileService.getProfileByUserId(userId);

    return ApiResponse.ok(profile, "Profile retrieved successfully").send(res);
  });

  findProfileByUserId = asyncHandler(async (req, res) => {
    const userId = req.user.id;

    const profile = await this.#profileService.findProfileByUserId(userId);

    return ApiResponse.ok(profile, "Profile retrieved successfully").send(res);
  });

  createProfile = asyncHandler(async (req, res) => {
    const userId = req.user.id;
    const data = req.body;

    const profile = await this.#profileService.createProfile(userId, data);

    return ApiResponse.created(profile, "Profile created successfully").send(
      res,
    );
  });

  updateProfile = asyncHandler(async (req, res) => {
    const userId = req.user.id;
    const data = req.body;

    const profile = await this.#profileService.updateProfile(userId, data);

    return ApiResponse.ok(profile, "Profile updated successfully").send(res);
  });
}

export default new ProfileController();
