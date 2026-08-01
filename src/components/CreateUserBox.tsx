import { UserDTO } from "../objects/User";

import { useToastStore } from "../store/ToastStore";
import { ToastType } from "../objects/enums/ToastType";
import { createUser, login } from "../services/UserService";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { LoadingDisc } from "../assets/LoadingDisc";

export function CreateUserBox() {
  const [loading, setLoading] = useState<boolean>(false);
  const showToast = useToastStore((s) => s.showToast);
  const hideToast = useToastStore((s) => s.hideToast);
  const navigate = useNavigate();

  async function handleSubmit(e: {
    preventDefault: () => void;
    currentTarget: HTMLFormElement | undefined;
  }) {
    e.preventDefault();
    const formData: FormData = new FormData(e.currentTarget);
    const username = formData.get("username") as string;
    const firstName = formData.get("firstName") as string;
    const lastName = formData.get("lastName") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const confirmPassword = formData.get("confirmPassword") as string;

    if (password !== confirmPassword) {
      showToast(
        ToastType.ERROR,
        "Password don't match",
        "Your password need to match the confirmation to ensure you've entered the intended password.",
      );
      return;
    }

    const userDTO = new UserDTO(username, firstName, lastName, email, password);

    const message = userDTO.checkPropertiesValidity();

    if (message !== "ok") {
      showToast(ToastType.ERROR, "Invalid data fields", message);
      return;
    }

    setLoading(true);

    const response = await createUser(userDTO);

    if (!response.success) {
      showToast(ToastType.ERROR, "Could Not Create User", response.error);
      setLoading(false);
      return;
    }

    if (response.success && response.user) {
      showToast(
        ToastType.OK,
        "Account Created",
        `User: ${response.user.username} created, redirecting to account page...`,
      );
      const loginResponse = await login(response.user.username, password);
      setLoading(false);
      if (!loginResponse.success) {
        showToast(
          ToastType.ERROR,
          "Error login in",
          "Could not log in automatically, please try manually.",
        );
        navigate("/");
        setTimeout(() => {
          hideToast();
        }, 3000);
        return;
      } else {
        navigate("/account");
        setTimeout(() => {
          hideToast();
        }, 1000);
      }
    }
  }

  return (
    <section className="login-or-create">
      <h2>Create user account</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="username">
          Username
          <input
            type="text"
            name="username"
            placeholder="Your username"
            minLength={5}
            maxLength={20}
          />
        </label>

        <label htmlFor="firstName">
          First Name
          <input type="text" name="firstName" placeholder="Your first name" />
        </label>

        <label htmlFor="lastName">
          Last name
          <input type="text" name="lastName" placeholder="Your last name" />
        </label>

        <label htmlFor="email">
          Email
          <input type="email" name="email" placeholder="Your email address" />
        </label>

        <label htmlFor="password">
          Password{" "}
          <input type="password" name="password" placeholder="Your password" />
        </label>

        <label htmlFor="password">
          Confirm
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm your password"
          />
        </label>

        <button type="submit" className="account-button">
          Create your account
        </button>
      </form>
      <LoadingDisc loading={loading} />
    </section>
  );
}
