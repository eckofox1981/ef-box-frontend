import { FolderSvg } from "../assets/FolderSvg";
import { FileSvg } from "../assets/FileSvg";
import { EFBoxFile } from "../objects/EFBoxFile";
import { EFBoxFolder } from "../objects/EFBoxFolder";
import "../styles/folder-file.css";
import "../styles/folders.css";

export function Folders() {
  let folder = new EFBoxFolder("yvbkliyhb", "RootFolder", null, [], []);
  const folder2 = new EFBoxFolder("je22fbnliejb", "Folder2", folder, [], []);
  const file = new EFBoxFile(
    "eailsfdbqioaweb",
    "file",
    folder.folderId ?? "we<ofkjn<w",
  );

  folder?.folders?.push(folder2);
  folder?.files?.push(file);

  // Add 20 test files to folder2
  for (let i = 1; i <= 20; i++) {
    const testFile = new EFBoxFile(
      `test-file-${i}`,
      `testfile${i}.txt`,
      folder2.folderId ?? "we<ofkjn<w",
    );
    folder2.files?.push(testFile);
  }

  const renderFolder = (
    folder: EFBoxFolder,
    depth: number = 0,
  ): React.ReactNode => {
    const indentStyle = { marginLeft: `${depth * 20}px` };

    return (
      <div key={folder.folderId}>
        <div style={indentStyle} className="folder-and-file-line">
          {depth > 0 && <span>|_ </span>}
          <FolderSvg /> {folder.name}
        </div>

        {folder?.files?.slice(0, 5).map((file: EFBoxFile) => (
          <div
            key={file.fileId}
            style={{ marginLeft: `${(depth + 1) * 20}px` }}
          >
            <span>|_ </span>
            <FileSvg /> {file.fileName}
          </div>
        ))}

        {folder?.files && folder.files.length > 5 && (
          <div style={{ marginLeft: `${(depth + 1) * 20}px` }}>
            <span>|_ (...)</span>
          </div>
        )}

        {folder?.folders?.map((f: EFBoxFolder) => renderFolder(f, depth + 1))}
      </div>
    );
  };

  return <section className="folder">{renderFolder(folder)}</section>;
}
