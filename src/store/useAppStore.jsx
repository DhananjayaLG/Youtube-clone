import { create } from "zustand";

const useAppStore = create((set) => ({
  isSidebarOpened: false,
  sideBarSelectedOption:"Home",
  setSideBarSelectedOption:(sideBarSelectedOption)=> set({sideBarSelectedOption}),
  toggleSidebar: () =>
    set((state) => ({ isSidebarOpened: !state.isSidebarOpened })),
}));

export default useAppStore;
