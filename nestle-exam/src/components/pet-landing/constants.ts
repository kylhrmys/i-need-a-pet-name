import type { FilterGroup, PetGender } from "../../stores/usePetLandingStore";

export const genders: PetGender[] = ["Male", "Female", "Both"];

export const filters = [
  "Famous",
  "Pet's Size",
  "Joyful",
  "Funny",
  "Food And Drinks",
  "International",
  "Others",
] as const;

export const fallbackAlphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export const defaultVisibleNamesCount = 7;
export const descriptionVisibleNamesCount = 9;
export const wheelDeltaThreshold = 120;
export const wheelCooldownMs = 220;
export const wheelIdleResetMs = 180;
export const maxWheelContribution = 42;

export const fallbackCategoryLabels: Record<string, string> = {
  "019c8a34-35f2-70b1-b866-69a4921d15a8": "Cartoon",
  "019c8a34-360e-727f-8ca1-81db96aba0f1": "Disney",
  "019c8a34-3617-70d5-a0bf-80fcf53288d4": "Classic",
  "019c8a34-3621-715f-96e3-a9ce5aa5de45": "Funny",
  "019c8a34-362d-7087-99c4-1a4eb48d3f6b": "Fun",
  "019c8a34-35ed-737c-acff-a43af999817c": "Tiny",
  "019c8a34-3624-7028-8af2-b9ad32f57ccb": "Strong",
  "019c8a34-35fa-71aa-96d2-430cba480210": "Playful",
  "019c8a34-3602-72a8-9455-e08065e0777f": "Sweet",
  "019c8a34-3619-7134-a023-806d72219174": "Gentle",
  "019c8a34-3611-73a8-90ac-bbacd3959385": "Foodie",
  "019c8a34-3632-730d-abe7-586246a7a24c": "Royal",
  "019c8a34-360b-735c-88e7-5d86357a91a2": "Nature",
  "019c8a34-361c-73fb-b8c9-db6b77d32feb": "Dreamy",
  "019c8a34-3627-7210-8e6c-478589659de5": "Adventurous",
  "019c8a34-3608-7310-857c-1c05bef421fc": "Elegant",
  "019c8a34-3629-703f-a33b-e128ebf3945c": "Bold",
  "019c8a34-361f-73d0-b3e4-ea8c48534146": "Lucky",
  "019c8a34-35fe-70e0-92dd-bf88d629b6bd": "Cosmic",
  "019c8a34-3585-7249-b7c2-a4f85945291e": "Vintage",
  "019c8a34-3635-7045-94b9-50a8908e6c31": "Sporty",
  "019c8a34-362f-7096-8883-def3ce86d797": "Cozy",
  "019c8a34-3605-7035-a765-6369f4a01b7b": "Wild",
  "019c8a34-35f6-70a9-bda7-5f0eaf8a07d5": "Magical",
  "019c8a34-3614-71a6-b955-df5540ecdfce": "Global",
};

export const categoriesByFilter: Record<FilterGroup, string[]> = {
  Famous: [
    "019c8a34-35f2-70b1-b866-69a4921d15a8",
    "019c8a34-360e-727f-8ca1-81db96aba0f1",
    "019c8a34-3617-70d5-a0bf-80fcf53288d4",
    "019c8a34-3632-730d-abe7-586246a7a24c",
  ],
  "Pet's Size": [
    "019c8a34-35ed-737c-acff-a43af999817c",
    "019c8a34-3624-7028-8af2-b9ad32f57ccb",
    "019c8a34-3619-7134-a023-806d72219174",
  ],
  Joyful: [
    "019c8a34-35fa-71aa-96d2-430cba480210",
    "019c8a34-3602-72a8-9455-e08065e0777f",
    "019c8a34-361c-73fb-b8c9-db6b77d32feb",
    "019c8a34-361f-73d0-b3e4-ea8c48534146",
  ],
  Funny: [
    "019c8a34-3621-715f-96e3-a9ce5aa5de45",
    "019c8a34-362d-7087-99c4-1a4eb48d3f6b",
  ],
  "Food And Drinks": [
    "019c8a34-3611-73a8-90ac-bbacd3959385",
    "019c8a34-362f-7096-8883-def3ce86d797",
  ],
  International: [
    "019c8a34-360b-735c-88e7-5d86357a91a2",
    "019c8a34-35fe-70e0-92dd-bf88d629b6bd",
    "019c8a34-3585-7249-b7c2-a4f85945291e",
    "019c8a34-3614-71a6-b955-df5540ecdfce",
  ],
  Others: [
    "019c8a34-3627-7210-8e6c-478589659de5",
    "019c8a34-3608-7310-857c-1c05bef421fc",
    "019c8a34-3629-703f-a33b-e128ebf3945c",
    "019c8a34-3635-7045-94b9-50a8908e6c31",
    "019c8a34-3605-7035-a765-6369f4a01b7b",
    "019c8a34-35f6-70a9-bda7-5f0eaf8a07d5",
  ],
};
