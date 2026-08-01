import classNames from "classnames";
import { useEffect, useState } from "react";
import { uploadFile } from "../../services/FileService";
import { useToastStore } from "../../store/ToastStore";
import { ToastType } from "../../objects/enums/ToastType";

import "../../styles/add-file.css";
import { FileType } from "../../objects/enums/FileType";
import { useFileMetaStore } from "../../store/FileMetaStore";
import { LoadingDisc } from "../../assets/LoadingDisc";

interface FileUploadProps {
  parentId: string;
  visible: string;
  onClose: () => void;
  getFolder: () => void;
}

export function FileUpload({
  parentId,
  visible,
  onClose,
  getFolder,
}: FileUploadProps) {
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
  const wordExtensions: string[] = ["DOC", "DOCM", "DOCX", "DOT"];
  const excelExtensions: string[] = [
    "CSV",
    "XLA",
    "XLAM",
    "XLS",
    "XLSB",
    "XLSM",
    "XLSX",
    "XLT",
    "XLTM",
    "XLTX",
    "XLW",
    "XML",
  ];
  const powerPointExtensions: string[] = [
    "POT",
    "POTM",
    "POTX",
    "PPA",
    "PPAM",
    "PPS",
    "PPSM",
    "PPSX",
    "PPT",
    "PPTM",
    "PPTX",
    "PPTX",
    "PPTX",
  ];

  const acceptableFormats = [
    ...wordExtensions,
    ...excelExtensions,
    ...powerPointExtensions,
    "image/*",
    ".pdf",
  ]
    .map((ext) => (ext.includes("/*") ? ext : `.${ext.toLowerCase()}`))
    .join(",");

  const [parentFolderId, setParentFolderID] = useState<string>("");
  const [file, setFile] = useState<File | null>(null);
  const [filePath, setFilePath] = useState<string>(
    "Click to select your file or drag and drop.",
  );
  const [loading, setLoading] = useState<boolean>(false);
  const showToast = useToastStore((s) => s.showToast);
  const hideToast = useToastStore((s) => s.hideToast);
  const showFileMeta = useFileMetaStore((s) => s.showFileMeta);

  useEffect(() => {
    setParentFolderID(parentId);
  }, [parentFolderId]);

  const dropHandler = (event: FileList | null) => {
    const selectedFile = event?.[0];
    if (!selectedFile) {
      showToast(ToastType.ERROR, "Error processing file", "File not found");
      return;
    }
    setFile(selectedFile);
    setFilePath(selectedFile.name);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dropHandler(e.dataTransfer.files); // ← Pass dropped files
  };

  const onConfirm = async () => {
    setLoading(true);
    const fileType = defineFileType(filePath);
    if (fileType === null) {
      setLoading(false);
      showToast(
        ToastType.ERROR,
        "FILE TYPE NOT RECOGNIZED",
        "Only Images, Word documents, Excel sheets, PowerPoint presentation and Pdf are allowed.",
      );
      setTimeout(hideToast(), 3000);
      return;
    }

    if (!file) {
      setLoading(false);
      showToast(
        ToastType.ERROR,
        "NO FILE INCLUDED",
        "You have not chosen a file, please drag and drop or choose a file.",
      );
      setTimeout(hideToast(), 3000);
      return;
    }

    const response = await uploadFile(parentFolderId, file, filePath, fileType);
    if (response.success && response.file) {
      showToast(
        ToastType.OK,
        "FILE UPLOADED",
        `"${filePath}" successfully uploaded.`,
      );
      onCancel();
      getFolder();
      const efboxFile = response.file;
      setLoading(false);
      showFileMeta(
        efboxFile.fileId,
        efboxFile.fileName,
        efboxFile.parentFolderId,
        () => getFolder(),
      );
    }

    if (!response.success)
      showToast(ToastType.ERROR, "COULD NOT UPLOAD FILE", response.error);
  };

  const onCancel = () => {
    setParentFolderID("");
    setFilePath("Click to select your file or drag and drop.");
    setFile(null);
    onClose();
  };

  const defineFileType = (fileName: string) => {
    const dot = fileName.lastIndexOf(".");
    const extension = fileName.toLocaleUpperCase().substring(dot + 1);

    if (extension === "PDF") return FileType.PDF;
    if (imageExtensions.includes(extension)) return FileType.IMAGE;
    if (wordExtensions.includes(extension)) return FileType.WORD;
    if (excelExtensions.includes(extension)) return FileType.EXCEL;
    if (powerPointExtensions.includes(extension)) return FileType.POWERPOINT;

    return null;
  };
  return (
    <div className={classNames("overlay", visible)} onClick={onCancel}>
      <div
        className={classNames("modal", "upload-file")}
        onClick={(e) => e.stopPropagation()}
      >
        <h2>Upload file</h2>
        <div className="file-drop-wrapper">
          <label
            className="file-drop-area"
            id="drop-area"
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <input
              type="file"
              multiple
              accept={acceptableFormats}
              onChange={(e) => dropHandler(e.target.files ?? null)}
              aria-label="File upload"
            />
            <span className="drop-area-text">{filePath}</span>
          </label>
        </div>
        <div className="button-group-horizontal">
          <LoadingDisc loading={loading} />
          <button className="confirm-button" onClick={onConfirm}>
            Add File
          </button>
          <button className="cancel-button" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
