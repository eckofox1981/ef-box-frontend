import { useEffect, useState } from "react";
import type { User } from "../objects/User";
import { UserAuthority } from "../objects/enums/UserAuthorities";
import { SecurityLog } from "./modals/SecurityLog";
import { UserRole } from "../objects/enums/UserRoles";
import { RevokeAdmins } from "./modals/RevokeAdmins";
import { RevokeLogAccess } from "./modals/RevokeLogAccess";
import { GrantAdminStatus } from "./modals/GrantAdminStatus";
import { GrantLogAccess } from "./modals/GrantLogAccess";
import { RequestLogAccess } from "./modals/RequestLogAccess";

interface AdminSectionProps {
  user: User | null;
}

export function AdminSection({ user }: AdminSectionProps) {
  const [hasLogAccess, setHasLogAccess] = useState<boolean>(false);
  const [hasRevokeAdminRole, setHasRevokeAdminRole] = useState<boolean>(false);
  const [hasRevokeLogAccess, setHasRevokeLogAccess] = useState<boolean>(false);
  const [hasGrantLogAccess, setHasGrantLogAccess] = useState<boolean>(false);
  const [isOwner, setIsOwner] = useState<boolean>(false);
  const [showSecurityLog, setShowSecurityLog] = useState<string>("hidden");
  const [showRevokeAdmins, setShowRevokeAdmins] = useState<string>("hidden");
  const [showRevokeLogAccess, setShowRevokeLogAccess] =
    useState<string>("hidden");
  const [showGrantAdmin, setShowGrantAdmin] = useState<string>("hidden");
  const [showGrantLogAccess, setShowGrantLogAccess] =
    useState<string>("hidden");
  const [showRequestLogAccess, setShowRequestLogAccess] =
    useState<string>("hidden");

  useEffect(() => {
    if (!user) return;

    if (user.authorities.includes(UserAuthority.LOG_ACCESS)) {
      setHasLogAccess(true);
    }

    if (user.authorities.includes(UserAuthority.REVOKE_ADMIN_ROLE)) {
      setHasRevokeAdminRole(true);
    }

    if (user.authorities.includes(UserAuthority.REVOKE_LOG_ACCESS)) {
      setHasRevokeLogAccess(true);
    }

    if (user.roles.includes(UserRole.OWNER)) {
      setIsOwner(true);
    }

    if (user.authorities.includes(UserAuthority.GRANT_LOG_ACCESS)) {
      setHasGrantLogAccess(true);
    }
  }, []);

  const displaySecurityLog = () => {
    setShowSecurityLog("");
  };

  const hideSecurityLog = () => {
    setShowSecurityLog("hidden");
  };

  const displayRevokeAdmins = () => {
    setShowRevokeAdmins("");
  };

  const hideRevokeAdmins = () => {
    setShowRevokeAdmins("hidden");
  };

  const displayRevokeLogAccess = () => {
    setShowRevokeLogAccess("");
  };

  const hideRevokeLogAccess = () => {
    setShowRevokeLogAccess("hidden");
  };

  const displayGrantAdmin = () => {
    setShowGrantAdmin("");
  };

  const hideGrantAdmin = () => {
    setShowGrantAdmin("hidden");
  };

  const displayGrantLogAccess = () => {
    setShowGrantLogAccess("");
  };

  const hideGrantLogAccess = () => {
    setShowGrantLogAccess("hidden");
  };

  const displayRequestLogAccess = () => {
    setShowRequestLogAccess("");
  };

  const hideRequestLogAccess = () => {
    setShowRequestLogAccess("hidden");
  };

  const renderButtons = () => {
    return (
      <>
        <div className="button-row">
          {hasLogAccess ? (
            <button className="account-button" onClick={displaySecurityLog}>
              See Security Log
            </button>
          ) : (
            <button
              className="account-button"
              onClick={displayRequestLogAccess}
            >
              Request Log Access
            </button>
          )}
          {hasRevokeAdminRole ? (
            <button className="account-button" onClick={displayRevokeAdmins}>
              Revoke Admin Role
            </button>
          ) : (
            ""
          )}
          {hasRevokeLogAccess ? (
            <button className="account-button" onClick={displayRevokeLogAccess}>
              Revoke Log Access
            </button>
          ) : (
            ""
          )}
          {isOwner ? (
            <button className="account-button" onClick={displayGrantAdmin}>
              Grant Admin Status
            </button>
          ) : (
            ""
          )}
          {hasGrantLogAccess ? (
            <button className="account-button" onClick={displayGrantLogAccess}>
              Grant Log Access
            </button>
          ) : (
            ""
          )}
        </div>
        <RevokeAdmins visible={showRevokeAdmins} hide={hideRevokeAdmins} />
        <RevokeLogAccess
          visible={showRevokeLogAccess}
          hide={hideRevokeLogAccess}
        />
        <GrantAdminStatus visible={showGrantAdmin} hide={hideGrantAdmin} />
        <GrantLogAccess
          visible={showGrantLogAccess}
          hide={hideGrantLogAccess}
        />
        <RequestLogAccess
          visible={showRequestLogAccess}
          hide={hideRequestLogAccess}
        />
      </>
    );
  };

  return (
    <section>
      {renderButtons()}
      <SecurityLog visible={showSecurityLog} onClose={hideSecurityLog} />
    </section>
  );
}
