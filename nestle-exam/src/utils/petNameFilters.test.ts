import { describe, expect, it } from "vitest";
import { filterPetNames } from "./petNameFilters";
import type { PetName } from "../actions/petNames";

const mockNames: PetName[] = [
  {
    id: "1",
    title: "Atlas",
    definition: "",
    gender: ["M"],
    categories: ["cartoon", "fun"],
  },
  {
    id: "2",
    title: "Ariel",
    definition: "",
    gender: ["F"],
    categories: ["disney"],
  },
  {
    id: "3",
    title: "Basil",
    definition: "",
    gender: ["M", "F"],
    categories: ["classic"],
  },
];

describe("filterPetNames", () => {
  it("filters names by selected letter and gender", () => {
    const results = filterPetNames({
      petNames: mockNames,
      selectedLetter: "A",
      selectedGender: "Male",
      selectedCategoryIds: [],
    });

    expect(results.map((item) => item.title)).toEqual(["Atlas"]);
  });

  it("applies category filtering on the already matched names", () => {
    const results = filterPetNames({
      petNames: mockNames,
      selectedLetter: "A",
      selectedGender: "Both",
      selectedCategoryIds: ["disney"],
    });

    expect(results.map((item) => item.title)).toEqual(["Ariel"]);
  });
});
