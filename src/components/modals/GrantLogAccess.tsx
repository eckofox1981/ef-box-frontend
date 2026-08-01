import classNames from "classnames";
import { useState } from "react";
import { useToastStore } from "../../store/ToastStore";
import { ToastType } from "../../objects/enums/ToastType";

import "../../styles/new-folder-modal.css";
import { grantLogAccess } from "../../services/AdminService";

interface GrantLogAccessProps {
  visible: string;
  hide: () => void;
}

export function GrantLogAccess({ visible, hide }: GrantLogAccessProps) {
  const [userId, setUserId] = useState("");
  const showToast = useToastStore((s) => s.showToast);
  const hideToast = useToastStore((s) => s.hideToast);

  const handleGrantAdmin = async () => {
    if (userId === "") {
      showToast(ToastType.WARNING, "Empty ID", "You need to enter an ID.");
      return;
    }

    const response = await grantLogAccess(userId);

    if (response.success) {
      showToast(ToastType.OK, "Log Access Granted", response.message);
      setTimeout(() => {
        handleClose;
        hideToast;
      }, 3000);
    } else {
      showToast(ToastType.ERROR, "Error Granting Log Access", response.message);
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
        <h2>Grant Log Access</h2>
        <p>Enter the user-id of the user you want to grant log access to:</p>
        <input
          type="text"
          placeholder="User-ID"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          className="userId-input"
        />
        <div className="button-row">
          <button className="account-button" onClick={handleGrantAdmin}>
            Grant Log Access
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
