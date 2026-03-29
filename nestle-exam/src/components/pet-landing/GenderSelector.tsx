import type { PetGender } from "../../stores/usePetLandingStore";

type GenderSelectorProps = {
  genders: PetGender[];
  selectedGender: PetGender;
  onSelectGender: (gender: PetGender) => void;
};

export function GenderSelector({
  genders,
  selectedGender,
  onSelectGender,
}: GenderSelectorProps) {
  return (
    <div className="container mx-auto w-full px-3 pb-6 pt-8 sm:px-6 sm:pb-8 sm:pt-10 lg:px-10 lg:pb-10 lg:pt-7">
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
                onClick={() => onSelectGender(gender)}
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
  );
}
