import { create } from "zustand";

const fileMetaStore = (set: any) => ({
  fileMeta: {
    fileId: "",
    fileName: "",
    parentFolderId: "",
    visible: "hidden",
    reloadFolder: () => {},
  },
  showFileMeta: (fileId: string, fileName: string, parentFolderId: string, reloadFolder: Function) =>
    set({
      fileMeta: {
        fileId: fileId,
        fileName: fileName,
        parentFolderId: parentFolderId,
        visible: "",
        reloadFolder: reloadFolder,
      },
    }),
  hideFileMeta: () =>
    set({
      fileMeta: {
        fileId: "",
        fileName: "",
        parentFolderId: "",
        visible: "hidden",
        reloadFolder: () => {},
      },
    }),
});

export const useFileMetaStore = create(fileMetaStore);
