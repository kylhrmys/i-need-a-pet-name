type LettersResponse = {
  data: string[];
};

type Category = {
  id: string;
  name: string;
  description: string;
};

type CategoriesResponse = {
  data: Category[];
};

const LETTERS_URL = "/letters.json";
const CATEGORIES_URL = "/categories.json";

let lettersPromise: Promise<string[]> | null = null;
let categoriesPromise: Promise<Category[]> | null = null;

export async function getLetters() {
  if (!lettersPromise) {
    lettersPromise = fetch(LETTERS_URL)
      .then(async (response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch letters");
        }

        return (await response.json()) as LettersResponse;
      })
      .then((payload) => {
        if (!payload?.data || !Array.isArray(payload.data)) {
          throw new Error("Invalid letters response");
        }

        return payload.data;
      });
  }

  return lettersPromise;
}

export async function getCategories() {
  if (!categoriesPromise) {
    categoriesPromise = fetch(CATEGORIES_URL)
      .then(async (response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch categories");
        }

        return (await response.json()) as CategoriesResponse;
      })
      .then((payload) => {
        if (!payload?.data || !Array.isArray(payload.data)) {
          throw new Error("Invalid categories response");
        }

        return payload.data;
      });
  }

  return categoriesPromise;
}

export type { Category };
