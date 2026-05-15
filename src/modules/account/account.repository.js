import prisma from "../../core/db/prisma.js";
import { generateUUID } from "../../core/utils/uuid.utils.js";
import { AccountAuthSelect, AccountCredentialsSelect, AccountSelect } from "./account.select.js";

class AccountRepository {
  #prisma;

  constructor(prismaClient = prisma) {
    this.#prisma = prismaClient;
  }

  async findByUserId(userId) {
    return await this.#prisma.account.findUnique({
      where: {
        userId,
      },
      select: AccountSelect,
    });
  }

  async findCredentialsByUserId(userId) {
    return await this.#prisma.account.findUnique({
      where: {
        userId,
      },
      select: AccountCredentialsSelect,
    });
  }

  async findAuthDataByUserId(userId) {
    return await this.#prisma.account.findUnique({
      where: {
        userId,
      },
      select: AccountAuthSelect,
    });
  }

  async create(userId, data) {
    return await this.#prisma.account.create({
      data: {
        userId,
        ...data,
      },
      select: AccountSelect,
    });
  }

  async update(userId, data) {
    return await this.#prisma.account.update({
      where: {
        userId,
      },
      data,
      select: AccountSelect,
    });
  }

  async delete(userId) {
    return await this.#prisma.account.delete({
      where: {
        userId,
      },
    });
  }
}

export { AccountRepository };
