import { UserDTO } from "../objects/User";

import { BASEURL } from "./Vars";

const USER_URL = BASEURL + "/user";

//const USER_CREATE_URL = USER_URL + "/register";

const USER_LOGIN_URL = USER_URL + "/login";

//const USER_DELETE_URL = USER_URL + "/delete";

//const USER_INFO_URL = USER_URL + "/info";

//const PASS_REC_URL = USER_URL + "/password-recovery";

//const PASS_CHANGE_URL = USER_URL + "/change-password";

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
