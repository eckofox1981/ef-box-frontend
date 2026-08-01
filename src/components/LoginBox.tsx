import { useState } from "react";
import { ToastType } from "../objects/enums/ToastType";
import { login } from "../services/UserService";

import { useToastStore } from "../store/ToastStore";
import { useNavigate } from "react-router-dom";
import { PasswordRecovery } from "./modals/PasswordRecovery";
import { useHiddenOnLoggedOutStore } from "../store/HiddenOnLoggedOut";

export function LoginBox() {
  const [showPassRecovery, setPassRecovery] = useState<string>("hidden");
  const showToast = useToastStore((s) => s.showToast);
  const showHiddenOnLoggedIn = useHiddenOnLoggedOutStore(
    (s) => s.showHiddenOnLoggedIn,
  );
  const hideHiddenOnLoggedOut = useHiddenOnLoggedOutStore(
    (s) => s.hideHiddenOnLoggedOut,
  );
  const navigate = useNavigate();

  async function handleSubmit(e: {
    preventDefault: () => void;
    currentTarget: HTMLFormElement | undefined;
  }) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const username = formData.get("username") as string;
    const password = formData.get("password") as string;
    const { success, error } = await login(username, password);

    if (success) {
      showToast(
        ToastType.OK,
        `Welcome ${username}`,
        "Redirecting to account page.",
      );
      showHiddenOnLoggedIn();
      navigate("/account");
    } else {
      showToast(
        ToastType.ERROR,
        "Unable to login:",
        error ? error : "Could not login",
      );
      hideHiddenOnLoggedOut();
    }
  }

  const displayPassRecovery = () => {
    setPassRecovery("");
  };

  const hidePassRecovery = () => {
    setPassRecovery("hidden");
  };

  return (
    <section className="login-or-create">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="username">
          Username
          <input type="userame" name="username" placeholder="Your username" />
        </label>
        <label htmlFor="password">
          Password{" "}
          <input type="password" name="password" placeholder="Your password" />
        </label>
        <button type="submit" className="account-button">
          Login
        </button>
        <button
          type="button"
          className="discret-button"
          onClick={displayPassRecovery}
        >
          Forgot password?
        </button>
      </form>
      <PasswordRecovery visible={showPassRecovery} hide={hidePassRecovery} />
    </section>
  );
}
