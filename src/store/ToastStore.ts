import { create } from "zustand";
import type { ToastType } from "../objects/enums/ToastType";

const toastStore = (set: any) => ({
  toast: {
    type: "",
    title: "",
    message: "",
    visible: "hidden",
  },
  showToast: (type: ToastType, title: string, message: string) =>
    set({
      toast: {
        type: type,
        title: title,
        message: message,
        visible: "",
      },
    }),
  hideToast: () =>
    set({
      toast: {
        type: "",
        title: "",
        message: "",
        visible: "hidden",
      },
    }),
});

export const useToastStore = create(toastStore);
