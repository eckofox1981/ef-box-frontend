import { create } from "zustand";

const newFolderStore = (set: any) => ({
  newFolder: {
    parentFolderId: "",
    parentFolderName: "",
    visible: "hidden",
  },
  showNewFolder: (parentFolderId: string, parentFolderName: string) =>
    set({
      newFolder: {
        parentFolderId: parentFolderId,
        parentFolderName: parentFolderName,
        visible: "",
      },
    }),
  hideNewFolder: () =>
    set({
      newFolder: {
        parentFolderId: "",
        parentFolderName: "",
        visible: "hidden",
      },
    }),
});

export const useNewFolderStore = create(newFolderStore);
