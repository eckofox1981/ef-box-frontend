import classNames from "classnames";
import { useState } from "react";
import { useToastStore } from "../../store/ToastStore";
import { ToastType } from "../../objects/enums/ToastType";
import { LoadingDisc } from "../../assets/LoadingDisc";
import {
  changePassword,
  login,
  passRecovery,
} from "../../services/UserService";
import { useNavigate } from "react-router-dom";

interface PasswordRecoveryProp {
  visible: string;
  hide: () => void;
}

export function PasswordRecovery({ visible, hide }: PasswordRecoveryProp) {
  const [username, setUsername] = useState<string>("");
  const [code, setCode] = useState<string>("");
  const [newPassword, setNewPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [buttonText, setButtonText] = useState<string>("Change Password");
  const [loading, setLoading] = useState<boolean>(false);
  const [showUsernameBox, setShowUsernameBox] = useState<string>("");
  const [showCodeBox, setShowCodeBox] = useState<string>("hidden");
  const navigate = useNavigate();

  const showToast = useToastStore((s) => s.showToast);
  const hideToast = useToastStore((s) => s.hideToast);

  const handleRequest = async () => {
    if (username === "") {
      showToast(ToastType.INFO, "No Username", "You need to enter a username.");
      return;
    }
    setLoading(true);
    const response = await passRecovery(username);

    if (response.success) {
      showToast(ToastType.OK, "Request sent", response.message);
      setTimeout(() => {
        setShowCodeBox("");
        setShowUsernameBox("hidden");
        hideToast();
      }, 3000);
    } else {
      showToast(ToastType.ERROR, "Request Unsuccessfull", response.message);
    }
    setLoading(false);
  };

  const handleNewPassword = async () => {
    if (code === "") {
      showToast(
        ToastType.INFO,
        "No code entered",
        "Please, enter the code you've received in your inbox.",
      );
      setButtonText("No code entered!");
      setTimeout(() => {
        hideToast();
        setButtonText("Change Password");
      }, 3000);
      return;
    }

    let codeInt: number = Number.parseInt(code);

    if (isNaN(codeInt)) {
      showToast(
        ToastType.INFO,
        "Not a number",
        "The code enterted was not a number. Please, enter the code you've received in your inbox.",
      );
      setButtonText("Code is not a  number!");
      setTimeout(() => {
        hideToast();
        setButtonText("Change Password");
      }, 3000);
      return;
    }

    if (newPassword !== confirmPassword) {
      showToast(
        ToastType.INFO,
        "Password do not match",
        "Please check that your passwords match.",
      );
      setButtonText("Passwords do not match!");
      setTimeout(() => {
        hideToast();
        setButtonText("Change Password");
      }, 3000);
      return;
    }

    setLoading(true);
    const response = await changePassword({
      username: username,
      newPassword: newPassword,
      code: codeInt,
    });

    setLoading(false);

    if (response.success) {
      showToast(
        ToastType.OK,
        "Code changed",
        `${response.message} Redirecting`,
      );
      handleClose();
      const loginResponse = await login(username, newPassword);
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
    } else {
      showToast(ToastType.ERROR, "Error Changing Password", response.message);
      return;
    }
  };

  const handleClose = () => {
    setShowCodeBox("hidden");
    setShowUsernameBox("");
    setNewPassword("");
    setConfirmPassword("");
    setCode("");
    hide();
  };

  return (
    <div className={classNames("overlay", visible)} onClick={handleClose}>
      <div
        className={classNames("modal", "new-folder")}
        onClick={(e) => e.stopPropagation()}
      >
        <h2>Password Recovery</h2>
        <p>Forgotten your password?</p>
        <p>
          No problem! Enter your username and click "Send Code" and a code will
          be sent to the associated email. This code be used to change your
          password.
        </p>
        <div className={showUsernameBox}>
          <p>
            <strong>Enter your username below:</strong>
          </p>
          <input
            type="text"
            placeholder="Enter your username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="userId-input"
          />

          {loading ? (
            <LoadingDisc loading={loading} />
          ) : (
            <div className="button-row">
              <button className="account-button" onClick={handleRequest}>
                Send code
              </button>
              <button
                className={classNames(
                  "folder-and-file-button",
                  "cancel-button",
                )}
                onClick={handleClose}
              >
                Cancel
              </button>
            </div>
          )}
        </div>
        <div className={showCodeBox}>
          <p>
            <strong>Enter the code you've received in your inbox:</strong>
          </p>
          <input
            type="text"
            placeholder="Recovery code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="userId-input"
          />
          <p>
            <strong>Enter your new password:</strong>
          </p>
          <input
            type="password"
            placeholder="New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="userId-input"
          />
          <input
            type="password"
            placeholder="New Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="userId-input"
          />
          <div className="button-row">
            <LoadingDisc loading={loading} />
            <button className="account-button" onClick={handleNewPassword}>
              {buttonText}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
