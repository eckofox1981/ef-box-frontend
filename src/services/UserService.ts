import {
  parseUserAuthority,
  type UserAuthority,
} from "../objects/enums/UserAuthorities";
import { parseUserRole, type UserRole } from "../objects/enums/UserRoles";
import { User, UserDTO } from "../objects/User";

import { BASEURL } from "./Vars";

const USER_URL = BASEURL + "/user";

const USER_CREATE_URL = USER_URL + "/register";

const USER_LOGIN_URL = USER_URL + "/login";

const USER_DELETE_URL = USER_URL + "/delete";

const USER_INFO_URL = USER_URL + "/info";

const PASS_REC_URL = USER_URL + "/password-recovery";

const PASS_CHANGE_URL = USER_URL + "/change-password";

const LOGOUT_URL = USER_URL + "/logout";

export async function login(
  username: string,
  password: string,
): Promise<{ success: boolean; error: string | null }> {
  const userDTO = new UserDTO(username, "", "", "", password);

  try {
    const response = await fetch(USER_LOGIN_URL, {
      method: "PUT",
      credentials: "include",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify(userDTO),
    });

    if (!response.ok) {
      const message = await response.text();
      throw new Error(message);
    }

    return { success: true, error: null };
  } catch (e: any) {
    return { success: false, error: e.message };
  }
}

export async function getInfo(): Promise<{
  success: boolean;
  error: string | null;
  user: User | null;
}> {
  try {
    const response = await fetch(USER_INFO_URL, {
      method: "GET",
      credentials: "include",
    });

    if (!response.ok) {
      const message = await response.text();
      throw new Error(message);
    }
    const json = await response.json();
    const roles: UserRole[] = json.roles.map((r: string) => parseUserRole(r));
    const authorities: UserAuthority[] = json.grantedAuthorities.map(
      (a: string) => parseUserAuthority(a),
    );
    const user = new User(
      json.username,
      json.userID,
      json.firstName,
      json.lastName,
      json.email,
      roles,
      authorities,
      json.rootFolderIDs,
    );

    return { success: true, error: null, user: user };
  } catch (e: any) {
    return { success: false, error: e.message, user: null };
  }
}

export async function createUser(userDTO: UserDTO) {
  try {
    const response = await fetch(USER_CREATE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userDTO),
    });

    if (!response.ok) {
      const message = await response.text();
      throw new Error(message);
    }

    const json = await response.json();
    const user = new User(
      json.username,
      json.userID,
      json.firstName,
      json.lastName,
      json.email,
      json.roles,
      json.grantedAuthorities,
      json.rootFolderIDs,
    );

    return { success: true, error: "", user: user };
  } catch (e: any) {
    return { success: false, error: e.message, user: null };
  }
}

export async function passRecovery(username: string) {
  try {
    const response = await fetch(PASS_REC_URL, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: username,
    });

    const message = await response.text();

    if (!response.ok) throw new Error(message);

    return { success: true, message: message };
  } catch (e: any) {
    return { success: false, message: e.message };
  }
}

export async function changePassword(passRecoveryDTO: {
  username: string;
  newPassword: string;
  code: number;
}) {
  try {
    const response = await fetch(PASS_CHANGE_URL, {
      method: "PUT",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify(passRecoveryDTO),
    });

    const message = await response.text();

    if (!response.ok) throw new Error(message);

    return { success: true, message: message };
  } catch (e: any) {
    return { success: false, message: e.message };
  }
}

export async function deleteAccount() {
  try {
    const response = await fetch(USER_DELETE_URL, {
      method: "DELETE",
      credentials: "include",
    });

    const message = await response.text();

    if (!response.ok) throw new Error(message);

    return { success: true, message: message };
  } catch (e: any) {
    return { success: false, message: e.message };
  }
}

export async function logout() {
  try {
    const response = await fetch(LOGOUT_URL, {
      method: "DELETE",
      credentials: "include",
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
