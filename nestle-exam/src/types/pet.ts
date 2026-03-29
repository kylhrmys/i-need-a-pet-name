export type ApiPetGender = "M" | "F";

export type PetGender = "Male" | "Female" | "Both";

export type FilterGroup =
  | "Famous"
  | "Pet's Size"
  | "Joyful"
  | "Funny"
  | "Food And Drinks"
  | "International"
  | "Others";

export type PetName = {
  id: string;
  title: string;
  definition: string;
  gender: ApiPetGender[];
  categories: string[];
};

export type Category = {
  id: string;
  name: string;
  description: string;
};
