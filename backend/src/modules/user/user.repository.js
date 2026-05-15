import prisma from "../../core/db/prisma.js";
import { generateUUID } from "../../core/utils/uuid.utils.js";
import { UserMeSelect, UserSelect } from "./user.select.js";

class UserRepository {
  #prisma;

  constructor(prismaClient = prisma) {
    this.#prisma = prismaClient;
  }

  async findAll() {
    return await this.#prisma.user.findMany({
      orderBy: {
        createdAt: "desc",
      },
      select: UserSelect,
    });
  }

  async findById(id) {
    return await this.#prisma.user.findUnique({
      where: {
        id,
      },
      select: UserSelect,
    });
  }

  async findByEmail(email) {
    return await this.#prisma.user.findUnique({
      where: {
        email,
      },
      select: UserSelect,
    });
  }

  async findMe(id) {
    return await this.#prisma.user.findUnique({
      where: {
        id,
      },
      select: UserMeSelect,
    });
  }

  async create(data) {
    return await this.#prisma.user.create({
      data: {
        id: generateUUID(),
        ...data,
      },
      select: UserSelect,
    });
  }

  async update(id, data) {
    return await this.#prisma.user.update({
      where: {
        id,
      },
      data,
      select: UserSelect,
    });
  }

  async delete(id) {
    return await this.#prisma.user.delete({
      where: {
        id,
      },
    });
  }
}

export { UserRepository };
