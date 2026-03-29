import type { FilterGroup } from "../../types/pet";
import { AnimatePresence, motion } from "framer-motion";
import { Chevron } from "./icons";

type FilterBarProps = {
  filters: readonly FilterGroup[];
  selectedFilter: FilterGroup;
  openFilterGroup: FilterGroup | null;
  visibleCategoryOptions: string[];
  selectedCategoryIds: string[];
  categoryLabelMap: Record<string, string>;
  onFilterClick: (filter: FilterGroup) => void;
  onCategoryToggle: (categoryId: string) => void;
  getCategoryLabel: (categoryId: string) => string;
};

export function FilterBar({
  filters,
  selectedFilter,
  openFilterGroup,
  visibleCategoryOptions,
  selectedCategoryIds,
  categoryLabelMap,
  onFilterClick,
  onCategoryToggle,
  getCategoryLabel,
}: FilterBarProps) {
  return (
    <div className="border-y border-[#d9d2cc] bg-[#fbfaf8]">
      <div className="container mx-auto flex w-full justify-center overflow-x-auto px-3 sm:px-6 lg:px-10">
        <div className="flex min-w-max items-center font-['Roboto'] text-[11px] text-[#6a615b] sm:text-[12px]">
          <span className="flex h-full items-center justify-center border-r border-[#d9d2cc] pr-4 font-semibold text-[#5b534d] sm:pr-6 md:pr-3 lg:pr-6">
            Filters:
          </span>

          <div className="flex items-center gap-1 border-r border-[#d9d2cc] pl-4 sm:gap-2 sm:pl-5 md:gap-0.5 md:pl-2.5 lg:gap-3 lg:pl-6">
            {filters.map((filter) => {
              const isExpanded = openFilterGroup === filter;

              return (
                <motion.button
                  key={filter}
                  type="button"
                  onClick={() => onFilterClick(filter)}
                  whileTap={{ scale: 0.98 }}
                  className={[
                    "relative -mb-px flex items-center whitespace-nowrap border-x border-t border-transparent px-3 py-4 leading-none transition-colors duration-200 sm:px-4 md:px-2 md:py-3.5 lg:px-5 lg:py-4",
                    isExpanded
                      ? "z-10 rounded-t-[3px] border-x-[#ee2b2b] border-t-[#ee2b2b] bg-[#fbfaf8] text-[#3d3733]"
                      : selectedFilter === filter
                        ? "text-[#3d3733] hover:text-[#3d3733]"
                        : "text-[#6a615b] hover:text-[#3d3733]",
                  ].join(" ")}
                  aria-expanded={isExpanded}
                >
                  <span>{filter}</span>
                  <Chevron expanded={isExpanded} />
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {openFilterGroup ? (
          <motion.div
            key={openFilterGroup}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden border-t border-[#ece5df]"
          >
            <div className="container mx-auto flex w-full justify-center overflow-x-auto px-3 sm:px-6 lg:px-10">
              <div className="flex min-w-max items-center font-['Roboto'] text-[11px] text-[#7d746d] sm:text-[12px]">
                <span className="invisible flex h-full items-center justify-center border-r border-transparent pr-4 font-semibold sm:pr-6 md:pr-3 lg:pr-6">
                  Filters:
                </span>

                <div className="flex items-center gap-8 py-4 pl-4 sm:pl-5 md:gap-4 md:py-3.5 md:pl-2.5 lg:gap-8 lg:py-4 lg:pl-6">
                  {visibleCategoryOptions.map((categoryId) => {
                    const isSelected = selectedCategoryIds.includes(categoryId);

                    return (
                      <motion.button
                        key={categoryId}
                        type="button"
                        onClick={() => onCategoryToggle(categoryId)}
                        whileTap={{ scale: 0.98 }}
                        className="flex items-center gap-2 whitespace-nowrap transition-opacity duration-200 hover:opacity-80 md:gap-1"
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
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
