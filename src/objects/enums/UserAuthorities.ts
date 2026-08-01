export enum UserAuthority {
  GRANT_LOG_ACCESS = "Grant Log Access",
  LOG_ACCESS = "Log Access",
  NONE = "",
  REVOKE_ADMIN_ROLE = "Revoke Admin Role",
  REVOKE_LOG_ACCESS = "Revoke Log Access",
}

export function parseUserAuthority(jsonEnum: string): UserAuthority {
  switch (jsonEnum) {
    case "GRANT_LOG_ACCESS":
      return UserAuthority.GRANT_LOG_ACCESS;
    case "LOG_ACCESS":
      return UserAuthority.LOG_ACCESS;
    case "REVOKE_ADMIN_ROLE":
      return UserAuthority.REVOKE_ADMIN_ROLE;
    case "REVOKE_LOG_ACCESS":
      return UserAuthority.REVOKE_LOG_ACCESS;
    default:
      return UserAuthority.NONE;
  }
}
