import type { PetName } from "../types/pet";
type PetNamesResponse = {
  data: PetName[];
};

const PET_NAMES_URL = "/names.json";

let petNamesPromise: Promise<PetName[]> | null = null;

export async function getPetNames() {
  if (!petNamesPromise) {
    petNamesPromise = fetch(PET_NAMES_URL)
      .then(async (response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch pet names");
        }

        return (await response.json()) as PetNamesResponse;
      })
      .then((payload) => {
        if (!payload?.data || !Array.isArray(payload.data)) {
          throw new Error("Invalid pet names response");
        }

        return [...payload.data].sort((left, right) =>
          left.title.localeCompare(right.title),
        );
      });
  }

  return petNamesPromise;
}

export type { PetName };
