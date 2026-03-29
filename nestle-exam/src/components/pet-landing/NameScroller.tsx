import type { PetName } from "../../types/pet";
import { motion } from "framer-motion";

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
          ? "flex-1 min-w-[220px] sm:min-w-[250px] md:min-w-[210px] lg:min-w-[320px]"
          : "min-w-[200px] pr-2 sm:min-w-[230px] md:min-w-[175px] lg:min-w-[250px]",
        namesColumnHeightClass,
      ].join(" ")}
    >
      <motion.div
        layout
        transition={{ duration: 0.22, ease: "easeOut" }}
        className="flex h-full flex-col items-center justify-center"
      >
        {visibleNames.map((petName, index) => {
          const isActive = index === middleVisibleIndex && !!petName;
          const isMiddleSlot = index === middleVisibleIndex;
          const slotWrapperClass = isMiddleSlot
            ? "flex h-[80px] items-center justify-center md:h-[60px] lg:h-[80px]"
            : "flex h-[60px] items-center justify-center md:h-[45px] lg:h-[60px]";
          const slotTextClass = isDefinitionOpen
            ? isActive
              ? "font-['Roboto_Slab'] text-[45px] font-normal leading-none md:text-[34px] lg:text-[45px]"
              : "font-roboto-slab-light text-[35px] leading-none md:text-[26px] lg:text-[35px]"
            : isActive
              ? "font-['Roboto_Slab'] text-[80px] font-normal leading-none md:text-[60px] lg:text-[80px]"
              : "font-roboto-slab-light text-[60px] leading-none md:text-[45px] lg:text-[60px]";

          if (!petName) {
            return (
              <motion.div
                layout
                key={`empty-${index}`}
                aria-hidden="true"
                className={["w-full px-0", slotWrapperClass].join(" ")}
              >
                <span className={["block invisible", slotTextClass].join(" ")}>
                  Placeholder
                </span>
              </motion.div>
            );
          }

          return (
            <motion.button
              layout
              key={petName.id}
              type="button"
              onClick={() => onNameClick(petName.id)}
              animate={{ opacity: isActive ? 1 : 0.72 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className={[
                "w-full bg-transparent px-0 text-center transition-colors duration-200",
                slotWrapperClass,
                isActive
                  ? "text-[#ee2b2b]"
                  : "text-[#c8c1bb] hover:text-[#9d938a]",
              ].join(" ")}
            >
              <motion.span
                layout
                transition={{ duration: 0.2, ease: "easeOut" }}
                className={["block", slotTextClass].join(" ")}
              >
                {petName.title}
              </motion.span>
            </motion.button>
          );
        })}
      </motion.div>
    </div>
  );
}
