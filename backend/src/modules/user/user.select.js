const UserSelect = {
  id: true,
  email: true,
};

const UserMeSelect = {
  id: true,
  email: true,
  createdAt: true,
  profile: {
    select: {
      fullName: true,
      avatar: true,
    },
  },
  account: {
    select: {
      lastLoginAt: true,
    },
  },
};

export { UserSelect, UserMeSelect };
