import { create } from "zustand";

const hiddenOnLoggedOutStore = (set: any) => ({
  hiddenOnLoggedOut: { visible: "hidden" },
  showHiddenOnLoggedIn: () =>
    set({
      hiddenOnLoggedOut: { visible: "" },
    }),
  hideHiddenOnLoggedOut: () =>
    set({
      hiddenOnLoggedOut: { visible: "hidden" },
    }),
});

export const useHiddenOnLoggedOutStore = create(hiddenOnLoggedOutStore);
