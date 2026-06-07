import { useState } from "react";

import { UserDTO } from "../objects/User";

import { useToastStore } from "../store/ToastStore";
import { ToastType } from "../objects/enums/ToastType";

export function CreateUserBox() {
  const [message, setMessage] = useState<string>("");
  const toast = useToastStore((s) => s.toast);
  const showToast = useToastStore((s) => s.showToast);

  function handleSubmit(e: {
    preventDefault: () => void;
    currentTarget: HTMLFormElement | undefined;
  }) {
    e.preventDefault();
    const formData: FormData = new FormData(e.currentTarget);
    console.log(formData.get("username"));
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
    } else {
      showToast(ToastType.OK, "Account Created!", "");
      return;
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
            placeholder="Confirm youir password"
          />
        </label>

        <button type="submit" className="account-button">
          Create your account
        </button>
      </form>
    </section>
  );
}
