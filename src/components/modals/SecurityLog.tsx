import classNames from "classnames";
import { useEffect, useState } from "react";
import { LoadingDisc } from "../../assets/LoadingDisc";
import { getAllLogs } from "../../services/AdminService";

import "../../styles/security-logs.css";

interface SecurityLogProps {
  visible: string;
  onClose: () => void;
}

export function SecurityLog({ visible, onClose }: SecurityLogProps) {
  const [loading, setLoading] = useState(true);
  const [logs, setLogs] = useState<string>("");

  useEffect(() => {
    if (visible === "hidden") return;
    setLogs("");
    getLogs();
  }, [visible]);

  const getLogs = async () => {
    setLoading(true);
    const response: { success: boolean; logs?: string; error?: string } =
      await getAllLogs();
    const logs =
      response.success && response.logs
        ? response.logs
        : `<p class="error-message">${response.error}</p>`;

    setLogs(logs);
    setLoading(false);
  };

  const closeLogs = () => {
    setLogs("");
    onClose();
  };

  return (
    <>
      <button
        className={classNames("upper-right-cross-button", visible)}
        onClick={closeLogs}
      >
        X
      </button>
      <div
        className={classNames("overlay", "overlay-opaque", visible)}
        onClick={closeLogs}
      >
        <div
          className={classNames("security-log", "scrollable")}
          onClick={(e) => e.stopPropagation()}
        >
          {loading ? (
            <LoadingDisc loading={loading} />
          ) : (
            <div dangerouslySetInnerHTML={{ __html: logs }} />
          )}
        </div>
      </div>
    </>
  );
}
