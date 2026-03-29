import { create } from "zustand";

type PetGender = "Male" | "Female" | "Both";

type PetLandingStore = {
  selectedGender: PetGender;
  setSelectedGender: (gender: PetGender) => void;
};

export const usePetLandingStore = create<PetLandingStore>((set) => ({
  selectedGender: "Male",
  setSelectedGender: (gender) => set({ selectedGender: gender }),
}));

export type { PetGender };
