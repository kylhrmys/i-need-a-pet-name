import { motion } from "framer-motion";
import { NavigationChevron } from "./icons";

type NameNavigationProps = {
  onPrevious: () => void;
  onNext: () => void;
  hasPrevious: boolean;
  hasNext: boolean;
};

export function NameNavigation({
  onPrevious,
  onNext,
  hasPrevious,
  hasNext,
}: NameNavigationProps) {
  return (
    <div className="flex h-full min-h-[260px] flex-col items-center justify-between py-1 sm:min-h-[320px] lg:min-h-[420px]">
      <motion.button
        type="button"
        onClick={onPrevious}
        disabled={!hasPrevious}
        aria-label="Show previous name"
        whileTap={{ scale: 0.96 }}
        whileHover={hasPrevious ? { scale: 1.04 } : undefined}
        className="rounded-full p-2 transition-opacity duration-200 enabled:hover:opacity-70 disabled:cursor-not-allowed disabled:opacity-30"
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
        className="rounded-full p-2 transition-opacity duration-200 enabled:hover:opacity-70 disabled:cursor-not-allowed disabled:opacity-30"
      >
        <NavigationChevron direction="down" />
      </motion.button>
    </div>
  );
}
