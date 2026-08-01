import classNames from "classnames";
import {
  getAllLogAccessors,
  revokeLogAccess,
} from "../../services/AdminService";
import { useToastStore } from "../../store/ToastStore";
import type { User } from "../../objects/User";
import { ToastType } from "../../objects/enums/ToastType";
import { useEffect, useState } from "react";
import { LoadingDisc } from "../../assets/LoadingDisc";

import "../../styles/revoke-admin.css";

interface revokeLogAccessProps {
  visible: string;
  hide: () => void;
}

export function RevokeLogAccess({ visible, hide }: revokeLogAccessProps) {
  const [admins, setAdmins] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const showToast = useToastStore((s) => s.showToast);

  useEffect(() => {
    if (visible === "hidden") return;
    getAccessors();
  }, [visible]);

  const getAccessors = async () => {
    setLoading(true);
    const response = await getAllLogAccessors();
    if (response.success) {
      setAdmins(response.logAccessors);
    } else {
      showToast(
        ToastType.ERROR,
        "Failed to fetch log accessors: ",
        response.error,
      );
    }
    setLoading(false);
  };

  const handleRevoke = async (userId: string) => {
    const response = await revokeLogAccess(userId);
    if (response.success) {
      showToast(ToastType.OK, "Log access revoked.", response.message);
      getAccessors();
    } else {
      showToast(
        ToastType.ERROR,
        "Failed to revoke log access: ",
        response.message,
      );
    }
  };

  return (
    <div className={classNames("overlay", visible)} onClick={hide}>
      <div
        className={classNames("modal", "revoke-admins")}
        onClick={(e) => e.stopPropagation()}
      >
        <h2>Revoke Log Access</h2>
        <ul className="admin-list">
          {loading ? (
            <LoadingDisc loading={loading} />
          ) : admins.length > 0 ? (
            admins.map((admin) => (
              <li key={admin.userId} className="admin-item">
                <span>{admin.username}</span>
                <button
                  className={classNames("revoke-button", "account-button")}
                  onClick={() => handleRevoke(admin.userId)}
                >
                  Revoke
                </button>
              </li>
            ))
          ) : (
            <li className="empty-list-item">No log accessors found.</li>
          )}
        </ul>
        <button onClick={hide} className="cancel-button">
          Close
        </button>
      </div>
    </div>
  );
}
