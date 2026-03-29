import type { PetName } from "../../actions/petNames";

type NameScrollerProps = {
  visibleNames: Array<PetName | null>;
  middleVisibleIndex: number;
  namesColumnHeightClass: string;
  isDefinitionOpen: boolean;
  onWheel: React.WheelEventHandler<HTMLDivElement>;
  onNameClick: (nameId: string) => void;
};

export function NameScroller({
  visibleNames,
  middleVisibleIndex,
  namesColumnHeightClass,
  isDefinitionOpen,
  onWheel,
  onNameClick,
}: NameScrollerProps) {
  return (
    <div
      onWheel={onWheel}
      className={[
        "overflow-hidden overscroll-contain text-center select-none",
        !isDefinitionOpen
          ? "flex-1 min-w-[220px] sm:min-w-[250px] lg:min-w-[320px]"
          : "min-w-[200px] pr-2 sm:min-w-[230px] lg:min-w-[250px]",
        namesColumnHeightClass,
      ].join(" ")}
    >
      <div className="flex h-full flex-col items-center justify-center transition-all duration-300 ease-out">
        {visibleNames.map((petName, index) => {
          const isActive = index === middleVisibleIndex && !!petName;
          const isMiddleSlot = index === middleVisibleIndex;
          const slotWrapperClass = isMiddleSlot
            ? "flex h-[80px] items-center justify-center"
            : "flex h-[60px] items-center justify-center";
          const slotTextClass = isActive
            ? "font-['Roboto_Slab'] text-[80px] font-normal leading-none"
            : "font-roboto-slab-light text-[60px] leading-none";

          if (!petName) {
            return (
              <div
                key={`empty-${index}`}
                aria-hidden="true"
                className={["w-full px-0", slotWrapperClass].join(" ")}
              >
                <span className={["block invisible", slotTextClass].join(" ")}>
                  Placeholder
                </span>
              </div>
            );
          }

          return (
            <button
              key={petName.id}
              type="button"
              onClick={() => onNameClick(petName.id)}
              className={[
                "w-full bg-transparent px-0 text-center transition-colors duration-200",
                slotWrapperClass,
                isActive
                  ? "text-[#ee2b2b]"
                  : "text-[#c8c1bb] hover:text-[#9d938a]",
              ].join(" ")}
            >
              <span className={["block", slotTextClass].join(" ")}>
                {petName.title}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
