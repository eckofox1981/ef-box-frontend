import { FolderSvg } from "../assets/FolderSvg";
import { FileSvg } from "../assets/FileSvg";
import "../styles/folder-file.css";
import "../styles/folders.css";
import { useEffect, useState } from "react";
import { browseFolderMeta, deleteFolder } from "../services/FolderService";
import { EFBoxFolderMeta } from "../objects/EFBoxFolderMeta";
import { useToastStore } from "../store/ToastStore";
import { ToastType } from "../objects/enums/ToastType";
import { Link } from "react-router-dom";
import { TrashSvg } from "../assets/TrashSvg";
import { useConfirmStore } from "../store/ConfirmStore";

interface FoldersProps {
  folderIds: string[];
}

export function Folders({ folderIds }: FoldersProps) {
  const [loading, setLoading] = useState<boolean>(false);
  const [folderList, setFolderList] = useState<EFBoxFolderMeta[]>([]);
  const showToast = useToastStore((s) => s.showToast);
  const showConfirm = useConfirmStore((s) => s.showConfirm);

  useEffect(() => {
    loadFolders();
  }, []);

  const loadFolders = async () => {
    setLoading(true);
    await getFolders();

    renderFolders();
    setLoading(false);
  };

  const getFolders = async () => {
    const fList: EFBoxFolderMeta[] = [];

    await Promise.all(
      folderIds.map(async (id) => {
        const { success, error, folder } = await browseFolderMeta(id);
        if (success && folder !== null) {
          fList.push(folder as EFBoxFolderMeta);
        } else {
          showToast(ToastType.ERROR, id, error);
        }
      }),
    );

    setFolderList(fList);
    return fList; // Return so caller can wait for it
  };

  const renderFolders = (): React.ReactNode => {
    return folderList.map((f) => f && renderFolder(f, 0));
  };

  const renderFolder = (
    folder: EFBoxFolderMeta,
    depth: number = 0,
  ): React.ReactNode => {
    const indentStyle = { marginLeft: `${depth * 20}px` };
    const files = folder?.files ? Array.from(folder.files.entries()) : [];
    const childFolders = folder?.folders ? folder.folders : [];

    return (
      <div key={folder.folderId}>
        <div className="folder-and-file-line">
          <Link
            to={`/folder/${folder.folderId}`}
            className="folder-and-file-line"
            style={indentStyle}
          >
            {depth > 0 && <span>|_ </span>}
            <FolderSvg /> {folder.name}
          </Link>
          <button
            onClick={trashFolder(folder.folderId, folder.name)}
            className="transparent"
          >
            <TrashSvg />
          </button>
        </div>

        {files.map((file) => (
          <div
            key={file[0]}
            className="folder-and-file-line"
            style={{ marginLeft: `${(depth + 1) * 20}px` }}
          >
            <span>|_ </span>
            <FileSvg /> {file[1]}
          </div>
        ))}

        {folder?.files && folder.files.size > 5 && (
          <div style={{ marginLeft: `${(depth + 1) * 20}px` }}>
            <span>|_ (...)</span>
            <TrashSvg />
          </div>
        )}

        {childFolders.length > 0
          ? childFolders.map((f: EFBoxFolderMeta) =>
              f.folderId ? renderFolder(f, depth + 1) : null,
            )
          : null}
      </div>
    );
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

  const handleDeleteFolder = async (folderId: string) => {
    const { success, message } = await deleteFolder(folderId);
    if (success) {
      showToast(ToastType.OK, folderId, message);
      setTimeout(async () => {
        await loadFolders();
      }, 3000);
    } else {
      showToast(ToastType.ERROR, folderId, message);
    }
  };

  return loading ? (
    <div>LOADING</div>
  ) : (
    <section className="folder">{renderFolders()}</section>
  );
}
