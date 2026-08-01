import classNames from "classnames";
import { useEffect, useState } from "react";

import "../../styles/confirm-box.css";

interface ChangeNameProps {
  type: "folder" | "file";
  currentName: string;
  visible: string;
  onChangeName: (newName: string) => void;
  onCancel: () => void;
}

export function ChangeName({
  type,
  currentName,
  visible,
  onChangeName,
  onCancel,
}: ChangeNameProps) {
  const [fileFolder, setFileFolder] = useState<string>("folder");
  const [folderName, setFolderName] = useState<string>("");
  const [newName, setNewName] = useState<string>("");
  const [show, setShow] = useState<string>("hidden");

  useEffect(() => {
    setFileFolder(type);
    setFolderName(currentName);
    setShow(visible);

    if (visible === "hidden") {
      setFolderName("");
      setNewName("");
    }
  }, [visible]);

  return (
    <div className={classNames("overlay", show)} onClick={onCancel}>
      <div
        className={classNames("modal", "confirm-box")}
        onClick={(e) => e.stopPropagation()}
      >
        <h2>Change {fileFolder} name</h2>
        <p>Change the name of "{folderName}" to:</p>
        <input
          type="text"
          maxLength={100}
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
        />
        <div className="button-group">
          <button
            className={classNames("confirm-button", "change-name")}
            onClick={() => {
              onChangeName(newName);
            }}
          >
            Change {fileFolder} Name
          </button>
          <button className="cancel-button" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
