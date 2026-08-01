import { create } from "zustand";

const confirmStore = (set: any) => ({
  confirmStore: {
    visible: "hidden",
    message: "",
    onConfirm: () => {
      return true;
    },
    onCancel: () => {
      return false;
    },
  },
  showConfirm: (message: string, onConfirm: () => void, onCancel: () => void) =>
    set({
      confirmStore: {
        visible: "",
        message: message,
        onConfirm: onConfirm,
        onCancel: onCancel,
      },
    }),
  hideConfirm: () =>
    set({
      confirmStore: {
        visible: "hidden",
        message: "",
        onConfirm: () => {
          return true;
        },
        onCancel: () => {
          return false;
        },
      },
    }),
});

export const useConfirmStore = create(confirmStore);
