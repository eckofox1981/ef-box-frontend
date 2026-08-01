import { User } from "../objects/User";
import { ADMINPATH, BASEURL, REQUESTADMIN } from "./Vars";

const REQUEST_ADMIN = REQUESTADMIN;

const ADMIN_SERVICE_URL = BASEURL + ADMINPATH;

const GET_ALL_ADMINS = ADMIN_SERVICE_URL + "/get-all-admins";

const GET_ALL_LOG_ACCESSORS = ADMIN_SERVICE_URL + "/get-all-log-accessors";

const REQUEST_ADMIN_STATUS_URL = ADMIN_SERVICE_URL + REQUEST_ADMIN;

const REQUEST_LOG_ACCESS_URL = ADMIN_SERVICE_URL + "/request-log-access";

const GRANT_ADMIN_STATUS_URL = ADMIN_SERVICE_URL + "/grant-admin-status";

const GRANT_LOG_ACCESS_URL = ADMIN_SERVICE_URL + "/grant-log-access";

const REVOKE_ADMIN_STATUS_URL = ADMIN_SERVICE_URL + "/revoke-admin-status";

const REVOKE_LOG_ACCESS_URL = ADMIN_SERVICE_URL + "/revoke-log-access";

const GET_ALL_LOGS_URL = ADMIN_SERVICE_URL + "/fetch-all-logs";

export async function requestAdminStatus(code: string) {
  try {
    const response = await fetch(REQUEST_ADMIN_STATUS_URL, {
      method: "PUT",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: code,
    });

    const message = await response.text();
    if (!response.ok) {
      throw new Error(message);
    }

    return { success: true, message: message };
  } catch (e: any) {
    return { success: false, message: e.message };
  }
}

export async function requestLogAccess(code: string) {
  try {
    const response = await fetch(REQUEST_LOG_ACCESS_URL, {
      method: "PUT",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: code,
    });

    const message = await response.text();
    if (!response.ok) {
      throw new Error(message);
    }

    return { success: true, message: message };
  } catch (e: any) {
    return { success: false, message: e.message };
  }
}

export async function getAllLogs() {
  try {
    const response = await fetch(GET_ALL_LOGS_URL, {
      method: "GET",
      credentials: "include",
    });

    if (!response.ok) {
      const message = await response.text();
      throw new Error(message);
    }

    const logString = await response.text();
    const logs = logString;
    return { success: true, error: "", logs: logs };
  } catch (e: any) {
    return { success: false, error: e.message, logs: "" };
  }
}

export async function getAllAdmins() {
  try {
    const response = await fetch(GET_ALL_ADMINS, {
      method: "GET",
      credentials: "include",
    });

    if (!response.ok) {
      const message = await response.text();
      throw new Error(message);
    }

    const json = await response.json();
    const admins: User[] = json.map(
      (admin: any) =>
        new User(
          admin.username,
          admin.userID,
          admin.firstName,
          admin.lastName,
          admin.email,
          admin.roles,
          admin.authorities,
          admin.rootFolderIds,
        ),
    );
    return { success: true, error: "", admins: admins };
  } catch (e: any) {
    return { success: false, error: e.message, admins: [] };
  }
}

export async function revokeAdminStatus(userId: string) {
  try {
    const response = await fetch(REVOKE_ADMIN_STATUS_URL, {
      method: "DELETE",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: userId,
    });

    const message = await response.text();

    if (!response.ok) {
      throw new Error(message);
    }

    return { success: true, message: message };
  } catch (e: any) {
    return { success: false, message: e.message };
  }
}

export async function getAllLogAccessors() {
  try {
    const response = await fetch(GET_ALL_LOG_ACCESSORS, {
      method: "GET",
      credentials: "include",
    });

    if (!response.ok) {
      const message = await response.text();
      throw new Error(message);
    }

    const json = await response.json();
    const logAccessors: User[] = json.map(
      (accessor: any) =>
        new User(
          accessor.username,
          accessor.userID,
          accessor.firstName,
          accessor.lastName,
          accessor.email,
          accessor.roles,
          accessor.authorities,
          accessor.rootFolderIds,
        ),
    );
    return { success: true, error: "", logAccessors: logAccessors };
  } catch (e: any) {
    return { success: false, error: e.message, logAccessors: [] };
  }
}

export async function revokeLogAccess(userId: string) {
  try {
    const response = await fetch(REVOKE_LOG_ACCESS_URL, {
      method: "DELETE",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: userId,
    });

    const message = await response.text();

    if (!response.ok) {
      throw new Error(message);
    }

    return { success: true, message: message };
  } catch (e: any) {
    return { success: false, message: e.message };
  }
}

export async function grantAdminStatus(userId: string) {
  try {
    const response = await fetch(GRANT_ADMIN_STATUS_URL, {
      method: "PUT",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: userId,
    });

    const message = await response.text();
    if (!response.ok) {
      throw new Error(message);
    }

    return { success: true, message: message };
  } catch (e: any) {
    return { success: false, message: e.message };
  }
}

export async function grantLogAccess(userId: string) {
  try {
    const response = await fetch(GRANT_LOG_ACCESS_URL, {
      method: "PUT",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: userId,
    });

    const message = await response.text();
    if (!response.ok) {
      throw new Error(message);
    }

    return { success: true, message: message };
  } catch (e: any) {
    return { success: false, message: e.message };
  }
}
