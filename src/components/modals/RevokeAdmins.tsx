import classNames from "classnames";
import { getAllAdmins, revokeAdminStatus } from "../../services/AdminService";
import { useToastStore } from "../../store/ToastStore";
import type { User } from "../../objects/User";
import { ToastType } from "../../objects/enums/ToastType";
import { useEffect, useState } from "react";
import { LoadingDisc } from "../../assets/LoadingDisc";

import "../../styles/revoke-admin.css";

interface RevokeAdminsProps {
  visible: string;
  hide: () => void;
}

export function RevokeAdmins({ visible, hide }: RevokeAdminsProps) {
  const [admins, setAdmins] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const showToast = useToastStore((s) => s.showToast);

  useEffect(() => {
    if (visible === "hidden") return;
    getAdmins();
  }, [visible]);

  const getAdmins = async () => {
    setLoading(true);
    const response = await getAllAdmins();
    if (response.success) {
      setAdmins(response.admins);
    } else {
      showToast(ToastType.ERROR, "Failed to fetch admins: ", response.error);
    }
    setLoading(false);
  };

  const handleRevoke = async (userId: string) => {
    const response = await revokeAdminStatus(userId);
    if (response.success) {
      showToast(ToastType.OK, "Admin privileges revoked.", response.message);
      getAdmins();
    } else {
      showToast(
        ToastType.ERROR,
        "Failed to revoke admin role: ",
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
        <h2>Revoke Admin Role</h2>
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
            <li className="empty-list-item">No admins found.</li>
          )}
        </ul>
        <button onClick={hide} className="cancel-button">
          Close
        </button>
      </div>
    </div>
  );
}
