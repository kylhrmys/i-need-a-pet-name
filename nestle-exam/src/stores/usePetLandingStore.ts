import { create } from "zustand";

type PetGender = "Male" | "Female" | "Both";
type FilterGroup =
  | "Famous"
  | "Pet's Size"
  | "Joyful"
  | "Funny"
  | "Food And Drinks"
  | "International"
  | "Others";

type PetLandingStore = {
  selectedGender: PetGender;
  selectedFilter: FilterGroup;
  openFilterGroup: FilterGroup | null;
  selectedCategoryIds: string[];
  selectedLetter: string | null;
  setSelectedGender: (gender: PetGender) => void;
  setSelectedFilter: (filter: FilterGroup) => void;
  setOpenFilterGroup: (filter: FilterGroup | null) => void;
  toggleFilterGroup: (filter: FilterGroup) => void;
  toggleSelectedCategoryId: (categoryId: string) => void;
  setSelectedCategoryIds: (categoryIds: string[]) => void;
  setSelectedLetter: (letter: string | null) => void;
};

export const usePetLandingStore = create<PetLandingStore>((set) => ({
  selectedGender: "Male",
  selectedFilter: "Famous",
  openFilterGroup: null,
  selectedCategoryIds: [],
  selectedLetter: null,
  setSelectedGender: (gender) => set({ selectedGender: gender }),
  setSelectedFilter: (filter) => set({ selectedFilter: filter }),
  setOpenFilterGroup: (filter) => set({ openFilterGroup: filter }),
  toggleFilterGroup: (filter) =>
    set((state) => ({
      openFilterGroup: state.openFilterGroup === filter ? null : filter,
      selectedFilter: filter,
    })),
  toggleSelectedCategoryId: (categoryId) =>
    set((state) => ({
      selectedCategoryIds: state.selectedCategoryIds.includes(categoryId)
        ? state.selectedCategoryIds.filter(
            (currentCategoryId) => currentCategoryId !== categoryId,
          )
        : [...state.selectedCategoryIds, categoryId],
    })),
  setSelectedCategoryIds: (categoryIds) =>
    set({ selectedCategoryIds: categoryIds }),
  setSelectedLetter: (letter) => set({ selectedLetter: letter }),
}));

export type { FilterGroup, PetGender };
