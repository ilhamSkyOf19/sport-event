import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface LangState {
  event: string;
  setEvent: (event: string) => void;
}

export const useFilterEvent = create<LangState>()(
  persist(
    (set) => ({
      event: "all",

      setEvent: (event) =>
        set({
          event,
        }),
    }),
    {
      name: "filter-event-storage",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
