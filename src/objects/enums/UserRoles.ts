export enum UserRole {
  ADMIN = "Admin",
  ANONYMOUS = "Anonymous",
  OWNER = "Owner",
  USER = "User",
}

export function parseUserRole(jsonEnum: string): UserRole {
  const role: string = jsonEnum.substring(5);
  switch (role) {
    case "ADMIN":
      return UserRole.ADMIN;
    case "ANONYMOUS":
      return UserRole.ANONYMOUS;
    case "OWNER":
      return UserRole.OWNER;
    case "USER":
      return UserRole.USER;
    default:
      return UserRole.ANONYMOUS;
  }
}
