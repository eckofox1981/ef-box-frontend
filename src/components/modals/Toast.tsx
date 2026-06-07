import classNames from "classnames";

import { useToastStore } from "../../store/ToastStore";

import "../../styles/toast.css";

export function Toast() {
  const toast = useToastStore((s) => s.toast);
  const hideToast = useToastStore((s) => s.hideToast);

  return (
    <div onClick={hideToast} className={classNames("overlay", toast.visible)}>
      <div className={classNames(toast.type, "toast-message")}>
        <h3>{toast.title}</h3>
        <p>{toast.message}</p>
      </div>
    </div>
  );
}

//TODO: fix css for all enums and a main toast css
