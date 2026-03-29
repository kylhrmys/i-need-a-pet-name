import type { PetName } from "../actions/petNames";
import type { PetGender } from "../stores/usePetLandingStore";

const genderMap: Record<Exclude<PetGender, "Both">, "M" | "F"> = {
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
