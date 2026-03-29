import type { PetName } from "../../types/pet";
import { motion } from "framer-motion";
import { getGenderSymbol } from "./helpers";
import { LinkIcon, MessengerIcon, TwitterIcon } from "./icons";

type NameDetailsPanelProps = {
  selectedPetName: PetName;
  selectedCategoryHeading: string;
  selectedDefinition: string;
  relatedNames: string[];
};

export function NameDetailsPanel({
  selectedPetName,
  selectedCategoryHeading,
  selectedDefinition,
  relatedNames,
}: NameDetailsPanelProps) {
  return (
    <motion.div
      key={selectedPetName.id}
      initial={{ opacity: 0, x: 14 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -14 }}
      transition={{ duration: 0.24, ease: "easeOut" }}
      className="mx-auto w-full max-w-full text-left md:max-w-[360px] lg:max-w-full"
    >
      <div className="flex items-center gap-5 border-b border-[#e1d8d1] pb-6">
        <span className="text-[43px] leading-none text-[#433d39] md:text-[32px] lg:text-[49px]">
          {getGenderSymbol(selectedPetName.gender)}
        </span>
        <div>
          <p className="font-['Roboto'] text-[30px] font-medium leading-none text-[#433d39] md:text-[22px] lg:text-[30px]">
            {selectedCategoryHeading}
          </p>
          <p className="mt-1 text-[14px] text-[#8f8780] md:text-[12px] lg:text-[15px]">
            {selectedPetName.title}
          </p>
        </div>
      </div>

      <div className="border-b border-[#e1d8d1] py-6 sm:py-8">
        <p className="font-roboto-light text-[30px] leading-[55px] text-[#5a534f] md:text-[22px] md:leading-[40px] lg:text-[30px] lg:leading-[55px]">
          {selectedDefinition || "No definition available for this name yet."}
        </p>
      </div>

      <div className="flex items-end justify-between gap-6 pt-6">
        <div>
          <p className="text-[13px] font-semibold uppercase tracking-[0.04em] text-[#433d39]">
            Related name
          </p>
          <p className="mt-3 text-[14px] text-[#8f8780] md:text-[12px] lg:text-[15px]">
            {relatedNames.length
              ? relatedNames.join(" · ")
              : "No related names available."}
          </p>
        </div>

        <div className="flex items-center gap-3 text-white">
          {[
            { label: "Copy link", icon: <LinkIcon /> },
            { label: "Twitter", icon: <TwitterIcon /> },
            { label: "Messenger", icon: <MessengerIcon /> },
          ].map((item) => (
            <motion.button
              key={item.label}
              type="button"
              aria-label={item.label}
              whileTap={{ scale: 0.96 }}
              whileHover={{ scale: 1.04 }}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#433d39] transition-opacity duration-200 hover:opacity-85 md:h-8 md:w-8 lg:h-9 lg:w-9"
            >
              {item.icon}
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
