import { create } from "zustand";

type Filter = "all" | "active" | "completed";

type FilterState = {
  filter: Filter;
  setFilter: (filter: Filter) => void;
};

export const useFilterStore = create<FilterState>((set) => ({
  filter: "all",
  setFilter: (filter) => set({ filter }),
}));
