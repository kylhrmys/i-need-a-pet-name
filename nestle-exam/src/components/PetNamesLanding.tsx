import { useEffect, useMemo, useRef, useState, type WheelEvent } from "react";
import { getPetNames, type PetName } from "../actions/petNames";
import {
  getCategories,
  getLetters,
  type Category,
} from "../actions/referenceData";
import {
  usePetLandingStore,
  type FilterGroup,
  type PetGender,
} from "../stores/usePetLandingStore";

const genders: PetGender[] = ["Male", "Female", "Both"];
const filters = [
  "Famous",
  "Pet's Size",
  "Joyful",
  "Funny",
  "Food And Drinks",
  "International",
  "Others",
] as const;
const fallbackAlphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const defaultVisibleNamesCount = 7;
const descriptionVisibleNamesCount = 9;
const wheelDeltaThreshold = 70;
const wheelCooldownMs = 140;

const fallbackCategoryLabels: Record<string, string> = {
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

const categoriesByFilter: Record<FilterGroup, string[]> = {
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

const genderMap: Record<Exclude<PetGender, "Both">, "M" | "F"> = {
  Male: "M",
  Female: "F",
};

function Chevron({ expanded }: { expanded: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 8"
      className="ml-2 h-[7px] w-[11px] shrink-0 text-[#ee2b2b]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d={expanded ? "M1 6.75L6 1.75L11 6.75" : "M1 1.25L6 6.25L11 1.25"}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function NavigationChevron({ direction }: { direction: "up" | "down" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className="h-6 w-6 text-[#ee2b2b] sm:h-7 sm:w-7"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d={direction === "up" ? "M3 10L8 4L13 10" : "M3 6L8 12L13 6"}
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function getDefinitionText(definition: string) {
  if (!definition) {
    return "";
  }

  if (typeof window === "undefined") {
    return definition
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  const documentFragment = new DOMParser().parseFromString(
    definition,
    "text/html",
  );

  return documentFragment.body.textContent?.replace(/\s+/g, " ").trim() ?? "";
}

function getGenderSymbol(genders: string[]) {
  if (genders.includes("M") && genders.includes("F")) {
    return "⚥";
  }

  if (genders.includes("M")) {
    return "♂";
  }

  if (genders.includes("F")) {
    return "♀";
  }

  return "•";
}

function getCategoryLabel(categoryId: string) {
  return fallbackCategoryLabels[categoryId] ?? "Special";
}

function getWrappedIndex(index: number, total: number) {
  if (total <= 0) {
    return 0;
  }

  return ((index % total) + total) % total;
}

export default function PetNamesLanding() {
  const {
    selectedGender,
    selectedFilter,
    openFilterGroup,
    selectedCategoryIds,
    selectedLetter,
    setSelectedGender,
    toggleFilterGroup,
    toggleSelectedCategoryId,
    setSelectedLetter,
  } = usePetLandingStore();
  const [alphabet, setAlphabet] = useState<string[]>(fallbackAlphabet);
  const [categories, setCategories] = useState<Category[]>([]);
  const [petNames, setPetNames] = useState<PetName[]>([]);
  const [isLoadingNames, setIsLoadingNames] = useState(false);
  const [namesError, setNamesError] = useState<string | null>(null);
  const [selectedNameId, setSelectedNameId] = useState<string | null>(null);
  const [isDefinitionOpen, setIsDefinitionOpen] = useState(false);
  const wheelDeltaRef = useRef(0);
  const lastWheelTimeRef = useRef(0);

  useEffect(() => {
    let isMounted = true;

    setIsLoadingNames(true);

    getPetNames()
      .then((response) => {
        if (!isMounted) {
          return;
        }

        setPetNames(response);
        setNamesError(null);
      })
      .catch(() => {
        if (!isMounted) {
          return;
        }

        setNamesError("Unable to load pet names right now.");
      })
      .finally(() => {
        if (isMounted) {
          setIsLoadingNames(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    let isMounted = true;

    getCategories()
      .then((response) => {
        if (isMounted) {
          setCategories(response);
        }
      })
      .catch(() => {
        if (isMounted) {
          setCategories([]);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const categoryLabelMap = useMemo(() => {
    const entries = categories.map((category) => [category.id, category.name]);

    return Object.fromEntries(entries) as Record<string, string>;
  }, [categories]);

  useEffect(() => {
    let isMounted = true;

    getLetters()
      .then((letters) => {
        if (isMounted && letters.length) {
          setAlphabet(letters);
        }
      })
      .catch(() => {
        if (isMounted) {
          setAlphabet(fallbackAlphabet);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredNames = useMemo(() => {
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

      if (!apiGender) {
        if (!selectedCategoryIds.length) {
          return true;
        }

        return petName.categories.some((categoryId) =>
          selectedCategoryIds.includes(categoryId),
        );
      }

      if (!petName.gender.includes(apiGender)) {
        return false;
      }

      if (!selectedCategoryIds.length) {
        return true;
      }

      return petName.categories.some((categoryId) =>
        selectedCategoryIds.includes(categoryId),
      );
    });
  }, [petNames, selectedCategoryIds, selectedGender, selectedLetter]);

  useEffect(() => {
    if (!filteredNames.length) {
      setSelectedNameId(null);
      setIsDefinitionOpen(false);
      return;
    }

    setSelectedNameId((currentSelectedNameId) => {
      if (
        currentSelectedNameId &&
        filteredNames.some((petName) => petName.id === currentSelectedNameId)
      ) {
        return currentSelectedNameId;
      }

      return filteredNames[Math.min(3, filteredNames.length - 1)].id;
    });
  }, [filteredNames]);

  const selectedNameIndex = filteredNames.findIndex(
    (petName) => petName.id === selectedNameId,
  );
  const visibleNamesCount = isDefinitionOpen
    ? descriptionVisibleNamesCount
    : defaultVisibleNamesCount;
  const middleVisibleIndex = Math.floor(visibleNamesCount / 2);
  const selectedPetName =
    selectedNameIndex >= 0 ? filteredNames[selectedNameIndex] : null;
  const selectedDefinition = useMemo(
    () => getDefinitionText(selectedPetName?.definition ?? ""),
    [selectedPetName],
  );
  const relatedNames = useMemo(() => {
    if (!selectedPetName) {
      return [];
    }

    return filteredNames
      .filter((petName) => petName.id !== selectedPetName.id)
      .slice(0, 3)
      .map((petName) => petName.title);
  }, [filteredNames, selectedPetName]);
  const selectedCategoryLabels = useMemo(
    () =>
      (selectedPetName?.categories ?? []).map(
        (categoryId) =>
          categoryLabelMap[categoryId] ?? getCategoryLabel(categoryId),
      ),
    [categoryLabelMap, selectedPetName],
  );
  const selectedCategoryHeading = selectedCategoryLabels.length
    ? selectedCategoryLabels.slice(0, 2).join(" - ")
    : selectedFilter;

  const visibleNames = useMemo(() => {
    if (!filteredNames.length || selectedNameIndex < 0) {
      return Array.from({ length: visibleNamesCount }, () => null);
    }

    return Array.from({ length: visibleNamesCount }, (_, index) => {
      const sourceIndex = getWrappedIndex(
        selectedNameIndex + index - middleVisibleIndex,
        filteredNames.length,
      );

      return filteredNames[sourceIndex] ?? null;
    });
  }, [filteredNames, middleVisibleIndex, selectedNameIndex, visibleNamesCount]);

  const canCycleNames = filteredNames.length > 1;

  const selectRelativeName = (offset: number) => {
    if (selectedNameIndex < 0) {
      return;
    }

    const nextIndex = getWrappedIndex(
      selectedNameIndex + offset,
      filteredNames.length,
    );

    setSelectedNameId(filteredNames[nextIndex].id);
  };

  const handleNameClick = (nameId: string) => {
    if (isDefinitionOpen) {
      setSelectedNameId(nameId);
      return;
    }

    if (nameId === selectedNameId) {
      setIsDefinitionOpen(true);
      return;
    }

    setIsDefinitionOpen(false);
    setSelectedNameId(nameId);
  };

  const handleFilterClick = (filter: FilterGroup) => {
    toggleFilterGroup(filter);
  };

  const handleCategoryToggle = (categoryId: string) => {
    toggleSelectedCategoryId(categoryId);
  };

  const visibleCategoryOptions = openFilterGroup
    ? categoriesByFilter[openFilterGroup]
    : [];

  const handleNamesWheel = (event: WheelEvent<HTMLDivElement>) => {
    if (!filteredNames.length) {
      return;
    }

    event.preventDefault();

    const now = Date.now();
    wheelDeltaRef.current += event.deltaY;

    if (Math.abs(wheelDeltaRef.current) < wheelDeltaThreshold) {
      return;
    }

    if (now - lastWheelTimeRef.current < wheelCooldownMs) {
      return;
    }

    const direction = wheelDeltaRef.current > 0 ? 1 : -1;
    wheelDeltaRef.current = 0;
    lastWheelTimeRef.current = now;

    if (direction > 0) {
      selectRelativeName(1);
    } else if (direction < 0) {
      selectRelativeName(-1);
    }
  };

  useEffect(() => {
    wheelDeltaRef.current = 0;
    lastWheelTimeRef.current = 0;
  }, [selectedLetter, selectedGender]);

  return (
    <section className="min-h-screen w-full overflow-x-hidden bg-[#f8f7f3] font-['Roboto_Slab'] text-[#3b3532]">
      <div className="flex min-h-screen w-full flex-col">
        <div className="container mx-auto w-full px-3 pb-6 pt-8  sm:px-6 sm:pb-8 sm:pt-10 lg:px-10 lg:pb-10 lg:pt-7">
          <div className="mx-auto flex max-w-md flex-col items-center text-center">
            <p className="m-0 text-[16px] font-medium tracking-[0.01em] text-[#35302d] max-[420px]:text-[15px] sm:text-[17px]">
              Choose your pet’s gender
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 sm:mt-4 sm:gap-3">
              {genders.map((gender) => {
                const isActive = selectedGender === gender;

                return (
                  <button
                    key={gender}
                    type="button"
                    onClick={() => setSelectedGender(gender)}
                    className={[
                      "min-w-[58px] rounded-[2px] border px-3 py-1.5 text-[12px] font-medium transition-colors duration-200 sm:min-w-[64px] sm:px-4",
                      isActive
                        ? "border-[#ee2b2b] bg-[#ee2b2b] text-white"
                        : "border-[#ee2b2b] bg-transparent text-[#ee2b2b] hover:bg-[#fff0f0]",
                    ].join(" ")}
                  >
                    {gender}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className=" border-y border-[#d9d2cc] bg-[#fbfaf8]">
          <div className="container mx-auto flex w-full justify-center overflow-x-auto px-3 sm:px-6 lg:px-10">
            <div className="flex min-w-max items-center font-sans text-[11px] text-[#6a615b] sm:text-[12px]">
              <span className="border-r border-[#d9d2cc] items-center justify-center flex pr-4 h-full font-semibold text-[#5b534d] sm:pr-6">
                Filters:
              </span>

              <div className="flex items-center gap-1 border-r border-[#d9d2cc] pl-4 sm:gap-2 sm:pl-5 lg:gap-3 lg:pl-6">
                {filters.map((filter) => {
                  const isExpanded = openFilterGroup === filter;

                  return (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => handleFilterClick(filter)}
                      className={[
                        "relative -mb-px flex items-center whitespace-nowrap border-x border-t border-transparent px-3 py-4 leading-none transition-colors duration-200 sm:px-4 lg:px-5",
                        isExpanded
                          ? "z-999  rounded-t-[3px] border-x-[#ee2b2b] border-t-[#ee2b2b] bg-[#fbfaf8] text-[#3d3733]"
                          : selectedFilter === filter
                            ? "text-[#3d3733] hover:text-[#3d3733]"
                            : "text-[#6a615b] hover:text-[#3d3733]",
                      ].join(" ")}
                      aria-expanded={isExpanded}
                    >
                      <span>{filter}</span>
                      <Chevron expanded={isExpanded} />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {openFilterGroup ? (
            <div className="border-t border-[#ece5df]">
              <div className="container mx-auto flex w-full items-center gap-8 overflow-x-auto px-3 py-4 sm:px-6 lg:px-10">
                {visibleCategoryOptions.map((categoryId) => {
                  const isSelected = selectedCategoryIds.includes(categoryId);

                  return (
                    <button
                      key={categoryId}
                      type="button"
                      onClick={() => handleCategoryToggle(categoryId)}
                      className="flex items-center gap-2 whitespace-nowrap font-sans text-[11px] text-[#7d746d] transition-opacity duration-200 hover:opacity-80 sm:text-[12px]"
                    >
                      <span
                        className={[
                          "flex h-3.5 w-3.5 items-center justify-center rounded-[1px] border text-[9px] font-semibold leading-none",
                          isSelected
                            ? "border-[#ee2b2b] bg-[#ee2b2b] text-white"
                            : "border-[#ee2b2b] bg-transparent text-transparent",
                        ].join(" ")}
                      >
                        ✓
                      </span>
                      <span>
                        {categoryLabelMap[categoryId] ??
                          getCategoryLabel(categoryId)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}
        </div>

        <div className="container mx-auto flex-1 w-full  px-3 pb-10 pt-8  sm:px-6 sm:pb-14 sm:pt-10 lg:px-10 lg:pb-16 lg:pt-12">
          <div className="mx-auto w-full max-w-[1120px]">
            <h2 className="m-0 text-left font-serif text-[24px] font-normal tracking-[-0.02em] text-[#3e3733] max-[420px]:text-[22px] sm:text-[34px] lg:text-[41px]">
              All pets names
            </h2>

            <div className="mt-5 overflow-x-auto rounded-full border border-[#e4ddd8] bg-white px-2 py-2 shadow-[0_3px_12px_rgba(63,47,38,0.08)] sm:mt-6 sm:px-3">
              <div className="flex min-w-max items-center gap-0.5 sm:min-w-full sm:justify-between sm:gap-1 lg:gap-1.5">
                {alphabet.map((letter) => {
                  const isActive = selectedLetter === letter;

                  return (
                    <button
                      key={letter}
                      type="button"
                      onClick={() =>
                        setSelectedLetter(
                          selectedLetter === letter ? null : letter,
                        )
                      }
                      aria-pressed={isActive}
                      className={[
                        "flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-medium transition-colors duration-200 sm:h-7 sm:w-7 sm:text-[12px] md:h-8 md:w-8 md:text-[13px] lg:h-9 lg:w-9 lg:text-[15px]",
                        isActive
                          ? "bg-[#ee2b2b] text-white"
                          : "text-[#3e3733] hover:bg-[#f4efea]",
                      ].join(" ")}
                    >
                      {letter}
                    </button>
                  );
                })}
              </div>
            </div>

            {selectedLetter ? (
              <div className="mt-10 grid items-start gap-8 lg:mt-14 lg:grid-cols-[minmax(220px,320px)_1fr] lg:gap-12 xl:grid-cols-[minmax(240px,360px)_1fr] xl:gap-16">
                <div
                  className={[
                    "order-2 flex items-start justify-center lg:order-1 lg:justify-start",
                    !isDefinitionOpen ? "lg:col-span-2" : "",
                  ].join(" ")}
                >
                  {isLoadingNames ? (
                    <div className="w-full max-w-[420px] text-center lg:text-left">
                      <p className="text-[22px] text-[#8e8780] sm:text-[28px]">
                        Loading {selectedLetter} names...
                      </p>
                    </div>
                  ) : namesError ? (
                    <div className="w-full max-w-[520px] text-center lg:text-left">
                      <p className="text-[18px] text-[#b54b4b] sm:text-[22px]">
                        {namesError}
                      </p>
                    </div>
                  ) : filteredNames.length ? (
                    <div
                      className={[
                        "flex items-center gap-6 sm:gap-8 lg:gap-10 xl:gap-12",
                        !isDefinitionOpen ? "w-full justify-between" : "",
                      ].join(" ")}
                    >
                      {!isDefinitionOpen ? (
                        <div className="flex flex-1 justify-center pr-1 sm:pr-2 lg:justify-start lg:pl-2 lg:pr-6">
                          <img
                            src="/Andromeda-dog.png"
                            alt="Dog preview for the selected pet names"
                            className="h-auto w-[270px] max-w-[74vw] min-w-0 sm:w-[340px] lg:w-[385px] xl:w-[415px]"
                          />
                        </div>
                      ) : null}

                      {isDefinitionOpen ? (
                        <div className="flex h-full min-h-[260px] flex-col items-center justify-between py-1 sm:min-h-[320px] lg:min-h-[420px]">
                          <button
                            type="button"
                            onClick={() => selectRelativeName(-1)}
                            disabled={!canCycleNames}
                            aria-label="Show previous name"
                            className="rounded-full p-2 transition-opacity duration-200 enabled:hover:opacity-70 disabled:cursor-not-allowed disabled:opacity-30"
                          >
                            <NavigationChevron direction="up" />
                          </button>

                          <button
                            type="button"
                            onClick={() => selectRelativeName(1)}
                            disabled={!canCycleNames}
                            aria-label="Show next name"
                            className="rounded-full p-2 transition-opacity duration-200 enabled:hover:opacity-70 disabled:cursor-not-allowed disabled:opacity-30"
                          >
                            <NavigationChevron direction="down" />
                          </button>
                        </div>
                      ) : null}

                      <div
                        onWheel={handleNamesWheel}
                        className={[
                          "overflow-hidden text-center select-none",
                          !isDefinitionOpen
                            ? "flex-1 min-w-[220px] sm:min-w-[250px] lg:min-w-[320px]"
                            : "min-w-[200px] pr-2 sm:min-w-[230px] lg:min-w-[250px]",
                        ].join(" ")}
                      >
                        <div className="flex flex-col items-center">
                          {visibleNames.map((petName, index) => {
                            const isActive =
                              index === middleVisibleIndex && !!petName;
                            const isMiddleSlot = index === middleVisibleIndex;
                            const slotWrapperClass = isDefinitionOpen
                              ? isMiddleSlot
                                ? "flex h-[62px] items-center justify-center"
                                : "flex h-[48px] items-center justify-center"
                              : isMiddleSlot
                                ? "flex min-h-[52px] items-center justify-center sm:min-h-[64px] lg:min-h-[76px] xl:min-h-[80px]"
                                : "flex min-h-[40px] items-center justify-center sm:min-h-[52px] lg:min-h-[62px] xl:min-h-[66px]";
                            const slotTextClass = isDefinitionOpen
                              ? isActive
                                ? "text-[45px] font-semibold leading-none"
                                : "text-[35px] font-normal leading-none"
                              : isActive
                                ? "text-[38px] font-semibold leading-[1.02] sm:text-[50px] lg:text-[62px] xl:text-[64px]"
                                : "text-[28px] font-normal leading-[1.04] sm:text-[40px] sm:leading-[1.02] lg:text-[50px] xl:text-[54px]";

                            if (!petName) {
                              return (
                                <div
                                  key={`empty-${index}`}
                                  aria-hidden="true"
                                  className={[
                                    "w-full px-0",
                                    slotWrapperClass,
                                  ].join(" ")}
                                >
                                  <span
                                    className={[
                                      "block invisible",
                                      slotTextClass,
                                    ].join(" ")}
                                  >
                                    Placeholder
                                  </span>
                                </div>
                              );
                            }

                            return (
                              <button
                                key={petName.id}
                                type="button"
                                onClick={() => handleNameClick(petName.id)}
                                className={[
                                  "w-full bg-transparent px-0 text-center transition-colors duration-200",
                                  slotWrapperClass,
                                  isActive
                                    ? "text-[#ee2b2b]"
                                    : "text-[#c8c1bb] hover:text-[#9d938a]",
                                ].join(" ")}
                              >
                                <span
                                  className={["block", slotTextClass].join(" ")}
                                >
                                  {petName.title}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {!isDefinitionOpen ? (
                        <div className="flex h-full min-h-[260px] flex-col items-center justify-between py-1 sm:min-h-[320px] lg:min-h-[420px]">
                          <button
                            type="button"
                            onClick={() => selectRelativeName(-1)}
                            disabled={!canCycleNames}
                            aria-label="Show previous name"
                            className="rounded-full p-2 transition-opacity duration-200 enabled:hover:opacity-70 disabled:cursor-not-allowed disabled:opacity-30"
                          >
                            <NavigationChevron direction="up" />
                          </button>

                          <button
                            type="button"
                            onClick={() => selectRelativeName(1)}
                            disabled={!canCycleNames}
                            aria-label="Show next name"
                            className="rounded-full p-2 transition-opacity duration-200 enabled:hover:opacity-70 disabled:cursor-not-allowed disabled:opacity-30"
                          >
                            <NavigationChevron direction="down" />
                          </button>
                        </div>
                      ) : null}
                    </div>
                  ) : (
                    <div className="w-full max-w-[520px] text-center lg:text-left">
                      <p className="text-[18px] text-[#8e8780] sm:text-[22px]">
                        No {selectedGender.toLowerCase()} pet names found for
                        the letter {selectedLetter}.
                      </p>
                    </div>
                  )}
                </div>

                <div
                  className="order-1 lg:order-2"
                  onWheel={isDefinitionOpen ? handleNamesWheel : undefined}
                >
                  {isDefinitionOpen && selectedPetName ? (
                    <div className="mx-auto w-full max-w-[520px] text-left">
                      <div className="flex items-center gap-5 border-b border-[#e1d8d1] pb-6">
                        <span className="text-[43px] leading-none text-[#433d39] sm:text-[49px]">
                          {getGenderSymbol(selectedPetName.gender)}
                        </span>
                        <div>
                          <p className="font-['Roboto'] text-[30px] font-medium leading-none text-[#433d39]">
                            {selectedCategoryHeading}
                          </p>
                          <p className="mt-1 text-[14px] text-[#8f8780] sm:text-[15px]">
                            {selectedPetName.title}
                          </p>
                        </div>
                      </div>

                      <div className="border-b border-[#e1d8d1] py-6 sm:py-8">
                        <p className="font-roboto-light text-[30px] leading-[55px] text-[#5a534f]">
                          {selectedDefinition ||
                            "No definition available for this name yet."}
                        </p>
                      </div>

                      <div className="flex items-end justify-between gap-6 pt-6">
                        <div>
                          <p className="text-[13px] font-semibold uppercase tracking-[0.04em] text-[#433d39]">
                            Related name
                          </p>
                          <p className="mt-3 text-[14px] text-[#8f8780] sm:text-[15px]">
                            {relatedNames.length
                              ? relatedNames.join(" · ")
                              : "No related names available."}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 text-[#433d39]">
                          {[0, 1, 2].map((item) => (
                            <span
                              key={item}
                              className="flex h-5 w-5 items-center justify-center rounded-full border border-[#433d39] text-[10px]"
                            >
                              •
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>
            ) : (
              <div className="relative mt-10 overflow-hidden sm:mt-14 lg:mt-16">
                <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center">
                  <p className="m-0 font-serif text-[clamp(3rem,18vw,9.2rem)] font-black uppercase leading-[0.82] tracking-[-0.05em] text-[#ee2b2b] max-[420px]:leading-[0.88]">
                    I NEED
                  </p>
                  <p className="m-0 font-serif text-[clamp(3rem,18vw,9.2rem)] font-black uppercase leading-[0.82] tracking-[-0.05em] text-[#ee2b2b] max-[420px]:leading-[0.88]">
                    A NAME
                  </p>
                </div>

                <div className="relative z-10 flex justify-center pt-8 sm:pt-10 lg:pt-8">
                  <img
                    src="/hero-dog.png"
                    alt="A puppy sitting in front of the hero heading"
                    className="h-auto w-[210px] max-w-[72vw] min-w-0 sm:w-[280px] md:w-[340px] lg:w-[370px]"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
