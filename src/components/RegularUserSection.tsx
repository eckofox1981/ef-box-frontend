import { useState } from "react";
import { RequestAdminStatus } from "./modals/RequestAdminStatus";

export function RegularUserSection() {
  const [showRequestAdminStatus, setShowRequestAdminStatus] =
    useState<string>("hidden");

  const displayRequestAdminStatus = () => {
    setShowRequestAdminStatus("");
  };

  const hideRequestAdminStatus = () => {
    setShowRequestAdminStatus("hidden");
  };

  const renderButtons = () => {
    return (
      <>
        <div className="button-row">
          <button
            className="account-button"
            onClick={displayRequestAdminStatus}
          >
            Request Admin Status
          </button>
        </div>
        <RequestAdminStatus
          visible={showRequestAdminStatus}
          hide={hideRequestAdminStatus}
        />
      </>
    );
  };

  return <section>{renderButtons()}</section>;
}
