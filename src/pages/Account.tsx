import { useEffect, useState } from "react";
import { getInfo } from "../services/UserService";
import { useToastStore } from "../store/ToastStore";
import { ToastType } from "../objects/enums/ToastType";
import { Folders } from "../components/Folders";

import "../styles/account.css";

export function Account() {
  const [loading, setLoading] = useState<boolean>(true);
  const [userHtml, setUserHtml] = useState<any>(null);
  const showToast = useToastStore((s) => s.showToast);

  const getUserInfo = async () => {
    const { success, error, user } = await getInfo();
    if (!success) {
      setLoading(false);
      showToast(ToastType.ERROR, "Error loading user info:", error ?? "error");
      return <div>NOT FOUND</div>;
    }

    const userFetched = user;
    setLoading(false);
    setUserHtml(
      <div className="user-data">
        <h2>{userFetched?.username}</h2>
        <i>{userFetched?.userId}</i>
        <p>
          <strong>Roles: </strong>
          {userFetched?.roles.map((r) => {
            return r + " ";
          })}
        </p>
        <p>
          <strong>Authorities: </strong>
          {userFetched?.authorities}
        </p>
      </div>,
    );
  };

  useEffect(() => {
    getUserInfo();
  }, []);

  return (
    <main>
      <section className="account-section">
        {loading === true ? <div>LOADING</div> : userHtml}
        {loading === true ? <div></div> : <Folders />}
      </section>
    </main>
  );
}
