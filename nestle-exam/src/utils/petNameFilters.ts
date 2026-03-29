import type { ApiPetGender, PetGender, PetName } from "../types/pet";

const genderMap: Record<Exclude<PetGender, "Both">, ApiPetGender> = {
  Male: "M",
  Female: "F",
};

type FilterPetNamesOptions = {
  petNames: PetName[];
  selectedLetter: string | null;
  selectedGender: PetGender;
  selectedCategoryIds: string[];
};

export function filterPetNames({
  petNames,
  selectedLetter,
  selectedGender,
  selectedCategoryIds,
}: FilterPetNamesOptions) {
  if (!selectedLetter) {
    return [];
  }

  const normalizedLetter = selectedLetter.toUpperCase();
  const apiGender =
    selectedGender === "Both" ? null : genderMap[selectedGender];

  return petNames.filter((petName) => {
    const matchesLetter = petName.title
      .trim()
      .toUpperCase()
      .startsWith(normalizedLetter);

    if (!matchesLetter) {
      return false;
    }

    if (apiGender && !petName.gender.includes(apiGender)) {
      return false;
    }

    if (!selectedCategoryIds.length) {
      return true;
    }

    return petName.categories.some((categoryId) =>
      selectedCategoryIds.includes(categoryId),
    );
  });
}
