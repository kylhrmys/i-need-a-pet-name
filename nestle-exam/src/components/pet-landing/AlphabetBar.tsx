type AlphabetBarProps = {
  alphabet: string[];
  selectedLetter: string | null;
  onSelectLetter: (letter: string) => void;
};

export function AlphabetBar({
  alphabet,
  selectedLetter,
  onSelectLetter,
}: AlphabetBarProps) {
  return (
    <div className="mt-5 overflow-x-auto rounded-full border border-[#e4ddd8] bg-white px-2 py-2 shadow-[0_3px_12px_rgba(63,47,38,0.08)] sm:mt-6 sm:px-3">
      <div className="flex min-w-max items-center gap-0.5 sm:min-w-full sm:justify-between sm:gap-1 lg:gap-1.5">
        {alphabet.map((letter) => {
          const isActive = selectedLetter === letter;

          return (
            <button
              key={letter}
              type="button"
              onClick={() => onSelectLetter(letter)}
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
  );
}
