import { AccountService } from "../../modules/account/account.service.js";
import { ProfileService } from "../../modules/profile/profile.service.js";
import { UserService } from "../../modules/user/user.service.js";

export function createServices(prisma) {
  const userService = new UserService(prisma);
  const profileService = new ProfileService(prisma);
  const accountService = new AccountService(prisma);

  return {
    userService,
    profileService,
    accountService,
  };
}
