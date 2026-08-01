import classNames from "classnames";
import { useConfirmStore } from "../../store/ConfirmStore";

import "../../styles/confirm-box.css";

export function ConfirmBox() {
  const confirmStore = useConfirmStore((state) => state.confirmStore);
  const hideConfirm = useConfirmStore((state) => state.hideConfirm);

  const handleConfirm = () => {
    confirmStore.onConfirm();
    hideConfirm();
  };

  const handleCancel = () => {
    confirmStore.onCancel();
    hideConfirm();
  };

  return (
    <div
      className={classNames("overlay", confirmStore.visible)}
      onClick={handleCancel}
    >
      <div
        className={classNames("modal", "confirm-box")}
        onClick={(e) => e.stopPropagation()}
      >
        <h2>Confirm Action</h2>
        <p>{confirmStore.message}</p>
        <div className="button-group">
          <button className="confirm-button" onClick={handleConfirm}>
            Confirm
          </button>
          <button className="cancel-button" onClick={handleCancel}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
