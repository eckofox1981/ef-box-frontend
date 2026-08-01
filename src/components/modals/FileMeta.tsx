import classNames from "classnames";
import { useFileMetaStore } from "../../store/FileMetaStore";
import { useEffect, useState } from "react";
import { browseFolderMeta } from "../../services/FolderService";

import "../../styles/file.css";
import { changeFileName, downloadFile } from "../../services/FileService";
import { useToastStore } from "../../store/ToastStore";
import { ToastType } from "../../objects/enums/ToastType";
import { ImageViewer } from "./ImageViewer";
import { Link } from "react-router-dom";
import { ChangeName } from "./ChangeName";

export function FileMeta() {
  const imageExtensions: string[] = [
    "JPG",
    "PNG",
    "GIF",
    "WEBP",
    "TIFF",
    "PSD",
    "RAW",
    "BMP",
    "HEIF",
    "INDD",
    "JPEG",
    "SVG",
    "AI",
    "EPS",
    "PDF",
  ];
  const [parentName, setParentName] = useState<string>("");
  const [isImage, setIsImage] = useState<boolean>(false);
  const [imageUrl, setImageUrl] = useState<string>("");
  const [showImageViewer, setShowImageViewer] = useState<string>("hidden");
  const [showChangeName, setShowChangeName] = useState<string>("hidden");
  const fileMeta = useFileMetaStore((s) => s.fileMeta);
  const hideFileMeta = useFileMetaStore((s) => s.hideFileMeta);
  const showFileMeta = useFileMetaStore((s) => s.showFileMeta);
  const showToast = useToastStore((s) => s.showToast);
  const hideToast = useToastStore((s) => s.hideToast);

  useEffect(() => {
    if (fileMeta.fileId === "") return;
    checkIfImage();
    getParentName();
  }, [fileMeta]);

  const checkIfImage = () => {
    const extension = fileMeta.fileName.split(".").pop()?.toUpperCase();
    if (extension && imageExtensions.includes(extension)) {
      setIsImage(true);
    } else {
      setIsImage(false);
    }
  };

  const getParentName = async () => {
    const response = await browseFolderMeta(fileMeta.parentFolderId);
    if (response.success) setParentName(response.folder?.name ?? "");
  };

  const getFile = async () => {
    const response = await downloadFile(fileMeta.fileId);
    if (response.success && response.blob) {
      if (isImage) {
        const url = window.URL.createObjectURL(response.blob);
        setImageUrl(url);
        setShowImageViewer("");
        return;
      }
      const url = window.URL.createObjectURL(response.blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileMeta.fileName; // filename the browser will save it as
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url); // free memory once done
    } else {
      showToast(ToastType.ERROR, "Error downloading file", response.error);
    }
  };

  const closeImageViewer = () => {
    setShowImageViewer("hidden");
  };

  const displayChangeName = () => {
    setShowChangeName("");
  };

  const hideChangeName = () => setShowChangeName("hidden");

  const changeName = async (newName: string) => {
    const response = await changeFileName(fileMeta.fileId, newName);
    if (newName === "") {
      showToast(
        ToastType.WARNING,
        "Empty name",
        "You need to enter a new name to make the change.",
      );
      return;
    }

    if (response.success) {
      showFileMeta(
        fileMeta.fileId,
        newName,
        fileMeta.parentFolderId,
        fileMeta.reloadFolder,
      );
      showToast(
        ToastType.OK,
        "File name changed",
        `Name changed to ${response.file?.fileName}, reloading files.`,
      );
      fileMeta.reloadFolder();
      setTimeout(() => {
        hideToast();
        setShowChangeName("hidden");
      }, 3000);
    } else {
      showToast(ToastType.ERROR, "Could not change file name", response.error);
    }
  };

  const onClose = () => {
    setParentName("");
    hideFileMeta();
  };

  return (
    <div className={classNames("overlay", fileMeta.visible)} onClick={onClose}>
      <div
        className={classNames("modal", "file-data-display")}
        onClick={(e) => e.stopPropagation()}
      >
        <h2>{fileMeta.fileName}</h2>
        <i>
          <strong>ID: </strong>
          {fileMeta.fileId}
        </i>
        <p>
          <strong>Parent folder: </strong>{" "}
          <Link to={`/folder/${fileMeta.parentFolderId}`}>{parentName}</Link>
        </p>
        <div className="button-group-horizontal">
          <button
            className="folder-and-file-button"
            onClick={displayChangeName}
          >
            Change file name
          </button>
          <button className="folder-and-file-button" onClick={getFile}>
            {isImage ? "View image" : "Download file"}
          </button>
          <button className="account-button" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
      <ImageViewer
        imageUrl={imageUrl}
        visible={showImageViewer}
        onClose={closeImageViewer}
      />
      <ChangeName
        type="file"
        currentName={fileMeta.fileName}
        visible={showChangeName}
        onChangeName={(newName: string) => changeName(newName)}
        onCancel={hideChangeName}
      />
    </div>
  );
}
