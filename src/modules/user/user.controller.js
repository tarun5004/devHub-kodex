import ApiResponse from "../../core/http/api.response.js";
import asyncHandler from "../../core/middlewares/asyncHandler.middleware.js";
import { UserService } from "./user.service.js";

class UserController {
  #userService;

  constructor(service = new UserService()) {
    this.#userService = service;
  }

  getAllUsers = asyncHandler(async (req, res) => {
    const users = await this.#userService.getAll();

    return ApiResponse.ok(users, "Users retrieved successfully.").send(res);
  });

  getUserById = asyncHandler(async (req, res) => {
    const id = req.params.id;

    const user = await this.#userService.getById(id);

    return ApiResponse.ok(user, "User retrieved successfully.").send(res);
  });

  findUserById = asyncHandler(async (req, res) => {
    const id = req.params.id;

    const user = await this.#userService.findById(id);

    return ApiResponse.ok(user, "User retrieved successfully.").send(res);
  });

  getUserByEmail = asyncHandler(async (req, res) => {
    const email = req.params.email;

    const user = await this.#userService.getByEmail(email);

    return ApiResponse.ok(user, "User retrieved successfully.").send(res);
  });

  findUserByEmail = asyncHandler(async (req, res) => {
    const email = req.params.email;

    const user = await this.#userService.findByEmail(email);

    return ApiResponse.ok(user, "User retrieved successfully.").send(res);
  });

  getMe = asyncHandler(async (req, res) => {
    const id = req.user.id;

    const user = await this.#userService.getMe(id);

    return ApiResponse.ok(user, "Profile retrieved successfully").send(res);
  });

  createUser = asyncHandler(async (req, res) => {
    const data = req.body;

    const user = await this.#userService.create(data);

    return ApiResponse.created(user, "User created successfully.").send(res);
  });

  updateUser = asyncHandler(async (req, res) => {
    const id = req.params.id;
    const data = req.body;

    const user = await this.#userService.update(id, data);

    return ApiResponse.ok(user, "User updated successfully.").send(res);
  });

  deleteUser = asyncHandler(async (req, res) => {
    const id = req.params.id;

    await this.#userService.delete(id);

    return ApiResponse.noContent("User deleted successfully.").send(res);
  });
}

export default new UserController();
