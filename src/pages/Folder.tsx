import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  browseFolder,
  changeFolderName,
  deleteFolder,
} from "../services/FolderService";
import { EFBoxFolder } from "../objects/EFBoxFolder";
import { useToastStore } from "../store/ToastStore";
import { ToastType } from "../objects/enums/ToastType";
import { FolderSvg } from "../assets/FolderSvg";
import { FileSvg } from "../assets/FileSvg";
import { useNewFolderStore } from "../store/NewFolderStore";
import { TrashSvg } from "../assets/TrashSvg";
import { useConfirmStore } from "../store/ConfirmStore";
import { ChangeName } from "../components/modals/ChangeName";
import { PenSvg } from "../assets/PenSvg";
import { HomeSvg } from "../assets/HomeSvg";
import { FileUpload } from "../components/modals/FileUpload";
import classNames from "classnames";
import { useFileMetaStore } from "../store/FileMetaStore";
import { changeFileName, deleteFile } from "../services/FileService";

export function Folder() {
  const [folder, setFolder] = useState<EFBoxFolder | null>(null);
  const [showChangeName, setShowChangeName] = useState<string>("hidden");
  const [currentName, setCurrentName] = useState<string>("");
  const [nameChangeId, setNameChangeId] = useState<string>("");
  const [changeNameType, setChangeNameType] = useState<"folder" | "file">(
    "folder",
  );
  const [showAddFile, setShowAddFile] = useState<string>("hidden");
  const folderId = useParams().folderId;
  const showNewFolder = useNewFolderStore((s) => s.showNewFolder);
  const showConfirm = useConfirmStore((s) => s.showConfirm);
  const navigate = useNavigate();
  const showFileMeta = useFileMetaStore((s) => s.showFileMeta);
  const showToast = useToastStore((s) => s.showToast);
  const hideToast = useToastStore((s) => s.hideToast);

  useEffect(() => {
    getFolder();
  }, [folderId]);

  const getFolder = async () => {
    const folderResponse = await browseFolder(folderId ?? "");

    if (folderResponse.success && folderResponse.folder) {
      setFolder(folderResponse.folder);
    } else {
      showToast(
        ToastType.ERROR,
        "Error loading folder:",
        folderResponse.error ?? "error",
      );
      setTimeout(() => navigate("/"), 3000);
    }
  };

  const navigateHome = () => {
    navigate("/account");
  };

  const backToParent = () => {
    if (folder?.parentFolderId) {
      navigate(`/folder/${folder.parentFolderId}`);
    } else {
      navigate("/account");
    }
  };

  const createNewFolder = () => {
    if (!folderId || !folder?.name) {
      showToast(
        ToastType.ERROR,
        "Error creating folder:",
        "Folder ID or name is missing",
      );
      return;
    }
    showNewFolder(folderId, folder?.name);
  };

  const trashFolder =
    (folderId: string | undefined, folderName: string | undefined) =>
    async () => {
      if (!folderId || !folderName) {
        showToast(ToastType.ERROR, "Error", "Folder ID or name is undefined");
        return;
      }

      showConfirm(
        `Are you sure you want to delete folder ${folderName}?`,
        () => handleDeleteFolder(folderId),
        () => showToast(ToastType.INFO, "Delete Folder", "Operation cancelled"), // Cancel callback
      );
    };

  const trashFile =
    (fileId: string | undefined, fileName: string | undefined) => async () => {
      if (!fileId || !fileName) {
        showToast(ToastType.ERROR, "Error", "File ID or name is undefined");
        return;
      }

      showConfirm(
        `Are you sure you want to delete file ${fileName}?`,
        () => handleDeleteFile(fileId),
        () => showToast(ToastType.INFO, "Delete File", "Operation cancelled"), // Cancel callback
      );
    };

  const handleDeleteFolder = async (folderId: string) => {
    const { success, message } = await deleteFolder(folderId);
    if (success) {
      showToast(ToastType.OK, folderId, message);
      setTimeout(async () => {
        await getFolder();
        hideToast;
      }, 3000);
    } else {
      showToast(ToastType.ERROR, folderId, message);
    }
  };

  const handleDeleteFile = async (fileId: string) => {
    const response = await deleteFile(fileId);
    if (response.success) {
      showToast(ToastType.OK, "Action successful", response.message);
      setTimeout(async () => {
        await getFolder();
        hideToast();
      }, 3000);
    } else {
      showToast(ToastType.ERROR, "Error deleting file", response.message);
    }
  };

  const showChangeNameModal = (
    type: "folder" | "file",
    id: string,
    oldName: string,
  ) => {
    setChangeNameType(type);
    setNameChangeId(id);
    setCurrentName(oldName);
    setShowChangeName("");
  };

  const changeName = async (
    type: "file" | "folder",
    id: string,
    newName: string,
  ) => {
    if (newName === "") {
      showToast(
        ToastType.WARNING,
        "Empty name",
        "You need to enter a new name to make the change.",
      );
      return;
    }

    if (type === "folder") {
      changingFolderName(id, newName);
    } else if (type === "file") {
      changingFileName(id, newName);
    } else
      showToast(
        ToastType.ERROR,
        "Error while changing name",
        "Could not assess if target was a file or a folder.",
      );
  };

  const changingFolderName = async (folderId: string, newName: string) => {
    const { success, error, folder } = await changeFolderName(
      folderId,
      newName,
    );

    if (success && folder) {
      showToast(
        ToastType.OK,
        "Folder name changed",
        `Name changed to ${folder.name}, reloading folders.`,
      );
      setTimeout(() => {
        getFolder();
        hideToast();
        setShowChangeName("hidden");
      }, 3000);
    } else {
      showToast(ToastType.ERROR, "Could not change folder name", error);
    }
  };

  const changingFileName = async (fileId: string, newName: string) => {
    const response = await changeFileName(fileId, newName);
    if (response.success) {
      showToast(
        ToastType.OK,
        "File name changed",
        `Name changed to ${response.file?.fileName}, reloading files.`,
      );
      setTimeout(() => {
        getFolder();
        hideToast();
        setShowChangeName("hidden");
      }, 3000);
    } else {
      showToast(ToastType.ERROR, "Could not change file name", response.error);
    }
  };

  const onShowAddFile = () => {
    setShowAddFile("");
  };

  const hideAddFile = () => {
    setShowAddFile("hidden");
  };

  return (
    <main>
      <section className="folder">
        {folder ? (
          <div>
            <h2>{folder.name}</h2>
            <p>Folder ID: {folder.folderId}</p>
            <ul className="button-group-horizontal">
              <li>
                <button className="account-button" onClick={navigateHome}>
                  <HomeSvg />
                </button>
              </li>
              <li>
                <button
                  className="account-button"
                  onClick={() => backToParent()}
                >
                  Back to Parent
                </button>
              </li>
              <li>
                <button
                  className="folder-and-file-button"
                  onClick={() => createNewFolder()}
                >
                  Add Folder
                </button>
              </li>
              <li>
                <button
                  className="folder-and-file-button"
                  onClick={() =>
                    showChangeNameModal(
                      "folder",
                      folder.folderId ?? "",
                      folder?.name ?? "",
                    )
                  }
                >
                  Change Folder Name
                </button>
              </li>
              <li>
                <button
                  className="folder-and-file-button"
                  onClick={onShowAddFile}
                >
                  Add File
                </button>
              </li>
            </ul>

            <div className="folders">
              {folder?.folders && folder.folders.length > 0 ? (
                folder.folders.map((f) => {
                  if (!f.folderId) return;
                  return (
                    <div className="single-folder" key={f.folderId}>
                      <Link
                        to={`/folder/${f.folderId}`}
                        className="folder-and-file-line"
                      >
                        <FolderSvg /> {f.name}
                      </Link>
                      <button
                        className="transparent"
                        onClick={() =>
                          showChangeNameModal(
                            "folder",
                            f?.folderId ?? "",
                            f?.name ?? "",
                          )
                        }
                      >
                        <PenSvg />
                      </button>
                      <button
                        className="transparent"
                        onClick={trashFolder(f.folderId, f.name)}
                      >
                        <TrashSvg />
                      </button>
                    </div>
                  );
                })
              ) : (
                <p>No subfolders</p>
              )}
            </div>
            <div className="files">
              {folder?.files ? (
                folder.files.map((f) => {
                  return (
                    <div className="single-file" key={f.fileId}>
                      <button
                        onClick={() =>
                          showFileMeta(
                            f.fileId,
                            f.fileName,
                            f.parentFolderId,
                            getFolder,
                          )
                        }
                        key={f.fileId}
                        className={classNames(
                          "folder-and-file-line",
                          "transparent",
                          "file-button",
                        )}
                      >
                        <FileSvg /> {f.fileName}
                      </button>
                      <button
                        className="transparent"
                        onClick={() =>
                          showChangeNameModal(
                            "file",
                            f?.fileId ?? "",
                            f?.fileName ?? "",
                          )
                        }
                      >
                        <PenSvg />
                      </button>
                      <button
                        className="transparent"
                        onClick={trashFile(f.fileId, f.fileName)}
                      >
                        <TrashSvg />
                      </button>
                    </div>
                  );
                })
              ) : (
                <p>No files</p>
              )}
            </div>
          </div>
        ) : (
          <p>Loading folder...</p>
        )}
      </section>
      <ChangeName
        type={changeNameType}
        onCancel={() => setShowChangeName("hidden")}
        onChangeName={(newName) =>
          changeName(changeNameType, nameChangeId, newName)
        }
        visible={showChangeName}
        currentName={currentName}
      />
      <FileUpload
        visible={showAddFile}
        parentId={folderId ?? ""}
        onClose={hideAddFile}
        getFolder={getFolder}
      />
    </main>
  );
}
