import classNames from "classnames";
import { useState } from "react";

import "../../styles/new-folder-modal.css";
import { grantAdminStatus } from "../../services/AdminService";
import { useToastStore } from "../../store/ToastStore";
import { ToastType } from "../../objects/enums/ToastType";

interface GrantAdminStatusProps {
  visible: string;
  hide: () => void;
}

export function GrantAdminStatus({ visible, hide }: GrantAdminStatusProps) {
  const [userId, setUserId] = useState("");
  const showToast = useToastStore((s) => s.showToast);
  const hideToast = useToastStore((s) => s.hideToast);

  const handleGrantAdmin = async () => {
    if (userId === "") {
      showToast(ToastType.WARNING, "Empty ID", "You need to enter an ID.");
      return;
    }

    const response = await grantAdminStatus(userId);

    if (response.success) {
      showToast(ToastType.OK, "Admin Status Granted", response.message);
      setTimeout(() => {
        handleClose;
        hideToast;
      }, 3000);
    } else {
      showToast(
        ToastType.ERROR,
        "Error Granting Admin Status",
        response.message,
      );
    }
  };

  const handleClose = () => {
    setUserId("");
    hide();
  };

  return (
    <div className={classNames("overlay", visible)} onClick={handleClose}>
      <div
        className={classNames("modal", "new-folder")}
        onClick={(e) => e.stopPropagation()}
      >
        <h2>Grant Admin Status</h2>
        <p>Enter the user-id of the user you want to grant admin status to:</p>
        <input
          type="text"
          placeholder="User-ID"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          className="userId-input"
        />
        <div className="button-row">
          <button className="account-button" onClick={handleGrantAdmin}>
            Grant Admin Status
          </button>
          <button
            className={classNames("folder-and-file-button", "cancel-button")}
            onClick={handleClose}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
