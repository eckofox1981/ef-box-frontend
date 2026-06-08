import { ToastType } from "../objects/enums/ToastType";
import { login } from "../services/UserService";

import { useToastStore } from "../store/ToastStore";
import { useNavigate } from "react-router-dom";

export function LoginBox() {
  const showToast = useToastStore((s) => s.showToast);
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
      navigate("/account");
    } else {
      showToast(
        ToastType.ERROR,
        "Unable to login:",
        error ? error : "Could not login",
      );
    }
  }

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
      </form>
    </section>
  );
}
