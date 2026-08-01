import classNames from "classnames";
import { useState } from "react";
import { requestAdminStatus } from "../../services/AdminService";
import { useToastStore } from "../../store/ToastStore";
import { ToastType } from "../../objects/enums/ToastType";
import { LoadingDisc } from "../../assets/LoadingDisc";

interface RequestAdminStatusProp {
  visible: string;
  hide: () => void;
}

export function RequestAdminStatus({ visible, hide }: RequestAdminStatusProp) {
  const [code, setCode] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const showToast = useToastStore((s) => s.showToast);
  const hideToast = useToastStore((s) => s.hideToast);

  const handleRequest = async () => {
    setLoading(true);
    const response = await requestAdminStatus(code);

    if (response.success) {
      showToast(ToastType.OK, "Request sent", response.message);
      setTimeout(() => {
        setCode("");
        handleClose();
        hideToast();
      }, 3000);
    } else {
      showToast(ToastType.ERROR, "Request Unsuccessfull", response.message);
    }
    setLoading(false);
  };

  const handleClose = () => {
    setCode("");
    hide();
  };

  return (
    <div className={classNames("overlay", visible)} onClick={handleClose}>
      <div
        className={classNames("modal", "new-folder")}
        onClick={(e) => e.stopPropagation()}
      >
        <h2>Request Admin Status</h2>
        <p>
          To become admin you need to ask the secret code to even be able to
          make the request.
        </p>
        <p>
          After receiving the code, you may enter it below, the owner will be
          notified and may approve your request.
        </p>
        <p>
          <strong>Enter the code below:</strong>
        </p>
        <input
          type="text"
          placeholder="Request code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="userId-input"
        />

        {loading ? (
          <LoadingDisc loading={loading} />
        ) : (
          <div className="button-row">
            <button className="account-button" onClick={handleRequest}>
              Request Admin Status
            </button>
            <button
              className={classNames("folder-and-file-button", "cancel-button")}
              onClick={handleClose}
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
