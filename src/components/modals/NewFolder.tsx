import classNames from "classnames";
import { useState } from "react";
import { useToastStore } from "../../store/ToastStore";
import { createFolder } from "../../services/FolderService";
import { ToastType } from "../../objects/enums/ToastType";
import { useNavigate } from "react-router-dom";

import "../../styles/new-folder-modal.css";
import { useNewFolderStore } from "../../store/NewFolderStore";

export function NewFolder() {
  const [folderName, setFolderName] = useState("");
  const newFolderStore = useNewFolderStore((s) => s.newFolder);
  const hideNewFolder = useNewFolderStore((s) => s.hideNewFolder);
  const showToast = useToastStore((s) => s.showToast);
  const hideToast = useToastStore((s) => s.hideToast);
  const navigate = useNavigate();

  const handleCreate = async () => {
    const folderResponse: {
      success: boolean;
      error: string | null;
      folder: any;
    } = await createFolder(folderName, newFolderStore.parentFolderId);

    if (folderResponse.success) {
      showToast(
        ToastType.OK,
        `Folder "${folderName}"`,
        "created successfully!",
      );
      navigate(`/folder/${folderResponse.folder.folderId}`);
      onClose();
      setTimeout(hideToast, 4000);
    } else {
      showToast(
        ToastType.ERROR,
        "Error creating folder:",
        folderResponse.error ?? "error",
      );
    }
  };

  const onClose = () => {
    setFolderName("");
    hideNewFolder();
  };

  return (
    <div
      className={classNames("overlay", newFolderStore.visible)}
      onClick={onClose}
    >
      <div
        className={classNames("modal", "new-folder")}
        onClick={(e) => e.stopPropagation()}
      >
        <h2>Create a New Folder in {newFolderStore.parentFolderName}</h2>
        <input
          type="text"
          placeholder="Folder Name"
          value={folderName}
          onChange={(e) => setFolderName(e.target.value)}
        />
        <button className="folder-and-file-button" onClick={handleCreate}>
          Create
        </button>
        <button
          className={classNames("folder-and-file-button", "cancel-button")}
          onClick={onClose}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
