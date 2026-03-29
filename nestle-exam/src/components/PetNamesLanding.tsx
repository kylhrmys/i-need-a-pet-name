import { useEffect, useMemo, useRef, useState, type WheelEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { getPetNames } from "../actions/petNames";
import { getCategories, getLetters } from "../actions/referenceData";
import { usePetLandingStore } from "../stores/usePetLandingStore";
import type { Category, FilterGroup, PetName } from "../types/pet";
import { filterPetNames } from "../utils/petNameFilters";
import { AlphabetBar } from "./pet-landing/AlphabetBar";
import {
  categoriesByFilter,
  defaultVisibleNamesCount,
  descriptionVisibleNamesCount,
  fallbackAlphabet,
  filters,
  genders,
  wheelCooldownMs,
  wheelDeltaThreshold,
  wheelIdleResetMs,
} from "./pet-landing/constants";
import { FilterBar } from "./pet-landing/FilterBar";
import { GenderSelector } from "./pet-landing/GenderSelector";
import {
  getCategoryLabel,
  getDefinitionText,
  getNormalizedWheelDelta,
} from "./pet-landing/helpers";
import { HeroState } from "./pet-landing/HeroState";
import { NameDetailsPanel } from "./pet-landing/NameDetailsPanel";
import { NameNavigation } from "./pet-landing/NameNavigation";
import { NameScroller } from "./pet-landing/NameScroller";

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
  const [nameLoadTrigger, setNameLoadTrigger] = useState(0);
  const wheelDeltaRef = useRef(0);
  const lastWheelTimeRef = useRef(0);
  const lastWheelInputTimeRef = useRef(0);

  useEffect(() => {
    if (!nameLoadTrigger || petNames.length) {
      return;
    }

    let isMounted = true;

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
  }, [nameLoadTrigger, petNames.length]);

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
    return filterPetNames({
      petNames,
      selectedLetter,
      selectedGender,
      selectedCategoryIds,
    });
  }, [petNames, selectedCategoryIds, selectedGender, selectedLetter]);

  const resolvedSelectedNameId = useMemo(() => {
    if (!filteredNames.length) {
      return null;
    }

    if (
      selectedNameId &&
      filteredNames.some((petName) => petName.id === selectedNameId)
    ) {
      return selectedNameId;
    }

    return filteredNames[Math.min(3, filteredNames.length - 1)].id;
  }, [filteredNames, selectedNameId]);

  const selectedNameIndex = filteredNames.findIndex(
    (petName) => petName.id === resolvedSelectedNameId,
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
      const sourceIndex = selectedNameIndex + index - middleVisibleIndex;

      return filteredNames[sourceIndex] ?? null;
    });
  }, [filteredNames, middleVisibleIndex, selectedNameIndex, visibleNamesCount]);

  const hasPreviousName = selectedNameIndex > 0;
  const hasNextName =
    selectedNameIndex >= 0 && selectedNameIndex < filteredNames.length - 1;

  const selectRelativeName = (offset: number) => {
    if (selectedNameIndex < 0) {
      return;
    }

    const nextIndex = Math.max(
      0,
      Math.min(filteredNames.length - 1, selectedNameIndex + offset),
    );

    setSelectedNameId(filteredNames[nextIndex].id);
  };

  const handleNameClick = (nameId: string) => {
    if (isDefinitionOpen) {
      setSelectedNameId(nameId);
      return;
    }

    if (nameId === resolvedSelectedNameId) {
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

  const handleLetterSelection = (letter: string) => {
    const nextLetter = selectedLetter === letter ? null : letter;

    setSelectedLetter(nextLetter);

    if (nextLetter && !petNames.length && !isLoadingNames) {
      setNamesError(null);
      setIsLoadingNames(true);
      setNameLoadTrigger((currentValue) => currentValue + 1);
    }
  };

  const visibleCategoryOptions = openFilterGroup
    ? categoriesByFilter[openFilterGroup]
    : [];
  const namesColumnHeightClass = isDefinitionOpen ? "h-[560px]" : "h-[440px]";

  const handleNamesWheel = (event: WheelEvent<HTMLDivElement>) => {
    if (!filteredNames.length) {
      return;
    }

    event.preventDefault();
    event.stopPropagation();

    const now = Date.now();
    const normalizedDelta = getNormalizedWheelDelta(event);

    if (!normalizedDelta) {
      return;
    }

    if (now - lastWheelInputTimeRef.current > wheelIdleResetMs) {
      wheelDeltaRef.current = 0;
    }

    lastWheelInputTimeRef.current = now;
    wheelDeltaRef.current += normalizedDelta;

    if (Math.abs(wheelDeltaRef.current) < wheelDeltaThreshold) {
      return;
    }

    if (now - lastWheelTimeRef.current < wheelCooldownMs) {
      return;
    }

    const direction = wheelDeltaRef.current > 0 ? 1 : -1;
    wheelDeltaRef.current = 0;
    lastWheelTimeRef.current = now;

    if (direction > 0 && hasNextName) {
      selectRelativeName(1);
    } else if (direction < 0 && hasPreviousName) {
      selectRelativeName(-1);
    }
  };

  useEffect(() => {
    wheelDeltaRef.current = 0;
    lastWheelTimeRef.current = 0;
    lastWheelInputTimeRef.current = 0;
  }, [selectedLetter, selectedGender]);

  return (
    <section className="min-h-screen w-full overflow-x-hidden bg-[#f8f7f3] font-['Roboto_Slab'] text-[#3b3532]">
      <div className="flex min-h-screen w-full flex-col">
        <GenderSelector
          genders={genders}
          selectedGender={selectedGender}
          onSelectGender={setSelectedGender}
        />

        <FilterBar
          filters={filters}
          selectedFilter={selectedFilter}
          openFilterGroup={openFilterGroup}
          visibleCategoryOptions={visibleCategoryOptions}
          selectedCategoryIds={selectedCategoryIds}
          categoryLabelMap={categoryLabelMap}
          onFilterClick={handleFilterClick}
          onCategoryToggle={handleCategoryToggle}
          getCategoryLabel={getCategoryLabel}
        />

        <div className="container mx-auto flex-1 w-full  px-3 pb-10 pt-8  sm:px-6 sm:pb-14 sm:pt-10 lg:px-10 lg:pb-16 lg:pt-12">
          <div className="mx-auto w-full max-w-[1120px]">
            <h2 className="m-0 text-left font-['Roboto_Slab'] text-[30px] font-normal tracking-[-0.02em] text-[#3e3733] max-[420px]:text-[22px] sm:text-[34px] lg:text-[41px]">
              All pets names
            </h2>

            <AlphabetBar
              alphabet={alphabet}
              selectedLetter={selectedLetter}
              onSelectLetter={handleLetterSelection}
            />

            <AnimatePresence mode="wait" initial={false}>
              {selectedLetter ? (
                <motion.div
                  key={`results-${selectedLetter}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.24, ease: "easeOut" }}
                  className="mt-10 grid items-start gap-8 md:mt-12 md:grid-cols-[minmax(180px,240px)_1fr] md:gap-8 lg:mt-14 lg:grid-cols-[minmax(220px,320px)_1fr] lg:gap-12 xl:grid-cols-[minmax(240px,360px)_1fr] xl:gap-16"
                >
                  <div
                    className={[
                      "order-2 flex items-start justify-center md:order-1 md:justify-start",
                      !isDefinitionOpen ? "md:col-span-2" : "",
                    ].join(" ")}
                  >
                    {isLoadingNames ? (
                      <div className="w-full max-w-[420px] text-center md:text-left">
                        <p className="text-[22px] text-[#8e8780] sm:text-[28px]">
                          Loading {selectedLetter} names...
                        </p>
                      </div>
                    ) : namesError ? (
                      <div className="w-full max-w-[520px] text-center md:text-left">
                        <p className="text-[18px] text-[#b54b4b] sm:text-[22px]">
                          {namesError}
                        </p>
                      </div>
                    ) : filteredNames.length ? (
                      <div
                        className={[
                          "flex items-center gap-6 sm:gap-8 md:gap-5 lg:gap-10 xl:gap-12",
                          !isDefinitionOpen ? "w-full justify-between" : "",
                        ].join(" ")}
                      >
                        {!isDefinitionOpen ? (
                          <div className="flex flex-1 justify-center pr-1 sm:pr-2 md:justify-start md:pl-1 md:pr-3 lg:pl-2 lg:pr-6">
                            <img
                              src="/Andromeda-dog.png"
                              alt="Dog preview for the selected pet names"
                              className="h-auto w-[270px] max-w-[74vw] min-w-0 sm:w-[340px] md:w-[255px] lg:w-[385px] xl:w-[415px]"
                            />
                          </div>
                        ) : null}

                        {isDefinitionOpen ? (
                          <NameNavigation
                            onPrevious={() => selectRelativeName(-1)}
                            onNext={() => selectRelativeName(1)}
                            hasPrevious={hasPreviousName}
                            hasNext={hasNextName}
                            namesColumnHeightClass={namesColumnHeightClass}
                          />
                        ) : null}

                        <NameScroller
                          visibleNames={visibleNames}
                          middleVisibleIndex={middleVisibleIndex}
                          namesColumnHeightClass={namesColumnHeightClass}
                          isDefinitionOpen={isDefinitionOpen}
                          onWheel={handleNamesWheel}
                          onNameClick={handleNameClick}
                        />

                        {!isDefinitionOpen ? (
                          <NameNavigation
                            onPrevious={() => selectRelativeName(-1)}
                            onNext={() => selectRelativeName(1)}
                            hasPrevious={hasPreviousName}
                            hasNext={hasNextName}
                            namesColumnHeightClass={namesColumnHeightClass}
                          />
                        ) : null}
                      </div>
                    ) : (
                      <div className="w-full max-w-[520px] text-center md:text-left">
                        <p className="text-[18px] text-[#8e8780] sm:text-[22px]">
                          No {selectedGender.toLowerCase()} pet names found for
                          the letter {selectedLetter}.
                        </p>
                      </div>
                    )}
                  </div>

                  <div
                    className="order-1 overscroll-contain md:order-2"
                    onWheel={isDefinitionOpen ? handleNamesWheel : undefined}
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {isDefinitionOpen && selectedPetName ? (
                        <NameDetailsPanel
                          selectedPetName={selectedPetName}
                          selectedCategoryHeading={selectedCategoryHeading}
                          selectedDefinition={selectedDefinition}
                          relatedNames={relatedNames}
                        />
                      ) : null}
                    </AnimatePresence>
                  </div>
                </motion.div>
              ) : (
                <HeroState key="hero-state" />
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
