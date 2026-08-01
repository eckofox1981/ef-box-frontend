import { useEffect, useState } from "react";
import { deleteAccount, getInfo } from "../services/UserService";
import { useToastStore } from "../store/ToastStore";
import { ToastType } from "../objects/enums/ToastType";
import { Folders } from "../components/Folders";

import "../styles/account.css";
import { User } from "../objects/User";
import { AdminSection } from "../components/AdminSection";
import { useNewFolderStore } from "../store/NewFolderStore";
import { useNavigate } from "react-router-dom";
import { UserRole } from "../objects/enums/UserRoles";
import { RegularUserSection } from "../components/RegularUserSection";
import { useConfirmStore } from "../store/ConfirmStore";

export function Account() {
  const [loading, setLoading] = useState<boolean>(true);
  const [user, setUser] = useState<User | null>(null);
  const [userHtml, setUserHtml] = useState<any>(null);
  const showToast = useToastStore((s) => s.showToast);
  const hideToast = useToastStore((s) => s.hideToast);
  const showConfirm = useConfirmStore((s) => s.showConfirm);
  const showNewFolder = useNewFolderStore((s) => s.showNewFolder);
  const navigate = useNavigate();

  const getUserInfo = async () => {
    const { success, error, user } = await getInfo();
    if (!success) {
      setLoading(false);
      showToast(ToastType.ERROR, "Error loading user info:", error ?? "error");
      return setTimeout(() => navigate("/"), 3000);
    }

    setUser(user);

    const userFetched = user;

    setLoading(false);
    setUserHtml(
      <div className="user-data">
        <h2>
          {userFetched?.username}{" "}
          <button className="delete-button" onClick={confirmDelete}>
            DELETE ACCOUNT
          </button>
        </h2>
        <i>{userFetched?.userId}</i>
        <div className="role-authorities">
          <strong>Roles: </strong>
          <div>
            {userFetched?.roles.map((r) => {
              return <p>{r}</p>;
            })}
          </div>
        </div>
        <div className="role-authorities">
          <strong>Authorities: </strong>
          <div>
            {!userFetched?.authorities ||
            userFetched?.authorities.length < 1 ? (
              <p>none</p>
            ) : (
              userFetched?.authorities.map((a) => {
                return <p className="indented">{a}</p>;
              })
            )}
          </div>
        </div>
      </div>,
    );
  };

  useEffect(() => {
    getUserInfo();
  }, []);

  const createNewFolder = () => {
    showNewFolder("0", "Root folder");
  };

  const handleDeleteAccount = async () => {
    const response = await deleteAccount();

    if (response.success) {
      showToast(ToastType.OK, "Account deleted", "Redirecting to start page.");
      setTimeout(hideToast, 3000);

      navigate("/");
    }
  };

  const confirmDelete = () => {
    showConfirm(
      "Are you sure you want to delete your account? This action cannot be reversed!",
      () => handleDeleteAccount(),
      () => showToast(ToastType.INFO, "Canceled", "Action canceled"),
    );
  };

  return (
    <main>
      <section className="account-section">
        {loading === true ? <div>LOADING</div> : userHtml}
        {loading === true ? (
          <div></div>
        ) : (
          <>
            {user?.roles?.includes(UserRole.ADMIN) ? (
              <AdminSection user={user} />
            ) : (
              <RegularUserSection />
            )}
            <button
              className="folder-and-file-button"
              onClick={() => createNewFolder()}
            >
              Add Folder
            </button>
            <Folders folderIds={user?.rootFolderIds ?? []} />
          </>
        )}
      </section>
    </main>
  );
}
