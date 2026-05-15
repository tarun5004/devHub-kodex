import prisma from "../../core/db/prisma.js";

class ProfileRepository {
  #prisma;
  constructor(prismaClient = prisma) {
    this.#prisma = prismaClient;
  }

  async findByUserId(userId) {
    return await this.#prisma.profile.findUnique({
      where: {
        userId,
      },
    });
  }

  async create(userId, data) {
    return await this.#prisma.profile.create({
      data: {
        userId,
        ...data,
      },
    });
  }

  async update(userId, data) {
    return await this.#prisma.profile.update({
      where: {
        userId,
      },
      data,
    });
  }
}

export { ProfileRepository };
