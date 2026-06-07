import { ToastType } from "../objects/enums/ToastType";
import { login } from "../services/UserService";

import { useToastStore } from "../store/ToastStore";

export function LoginBox() {
  const showToast = useToastStore((s) => s.showToast);

  function handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const username = formData.get("username") as string;
    const password = formData.get("password") as string;

    if (login(username, password)) {
      showToast(
        ToastType.OK,
        `Welcome ${username}`,
        "Redirecting to account page.",
      );
    } else {
      showToast(
        ToastType.ERROR,
        "Error while logging in",
        "Please check your credentials.",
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
