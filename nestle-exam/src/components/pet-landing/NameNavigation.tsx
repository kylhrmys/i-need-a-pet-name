import { motion } from "framer-motion";
import { NavigationChevron } from "./icons";

type NameNavigationProps = {
  onPrevious: () => void;
  onNext: () => void;
  hasPrevious: boolean;
  hasNext: boolean;
  namesColumnHeightClass: string;
};

export function NameNavigation({
  onPrevious,
  onNext,
  hasPrevious,
  hasNext,
  namesColumnHeightClass,
}: NameNavigationProps) {
  return (
    <div
      className={[
        "flex flex-col items-center justify-between py-[10px]",
        namesColumnHeightClass,
      ].join(" ")}
    >
      <motion.button
        type="button"
        onClick={onPrevious}
        disabled={!hasPrevious}
        aria-label="Show previous name"
        whileTap={{ scale: 0.96 }}
        whileHover={hasPrevious ? { scale: 1.04 } : undefined}
        className="flex h-10 w-10 items-center justify-center rounded-full transition-opacity duration-200 enabled:hover:opacity-70 disabled:cursor-not-allowed disabled:opacity-30 md:h-8 md:w-8 lg:h-10 lg:w-10"
      >
        <NavigationChevron direction="up" />
      </motion.button>

      <motion.button
        type="button"
        onClick={onNext}
        disabled={!hasNext}
        aria-label="Show next name"
        whileTap={{ scale: 0.96 }}
        whileHover={hasNext ? { scale: 1.04 } : undefined}
        className="flex h-10 w-10 items-center justify-center rounded-full transition-opacity duration-200 enabled:hover:opacity-70 disabled:cursor-not-allowed disabled:opacity-30 md:h-8 md:w-8 lg:h-10 lg:w-10"
      >
        <NavigationChevron direction="down" />
      </motion.button>
    </div>
  );
}
