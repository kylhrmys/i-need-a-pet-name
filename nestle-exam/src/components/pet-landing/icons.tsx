export function Chevron({ expanded }: { expanded: boolean }) {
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

export function NavigationChevron({ direction }: { direction: "up" | "down" }) {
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

export function LinkIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M10.1 13.9L13.9 10.1M8.35 15.65L6.4 17.6C4.86 19.14 2.36 19.14 0.82 17.6C-0.72 16.06 -0.72 13.56 0.82 12.02L4.77 8.07C6.31 6.53 8.81 6.53 10.35 8.07M15.65 8.35L17.6 6.4C19.14 4.86 19.14 2.36 17.6 0.82C16.06 -0.72 13.56 -0.72 12.02 0.82L8.07 4.77C6.53 6.31 6.53 8.81 8.07 10.35"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TwitterIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M19.23 7.31C19.24 7.48 19.24 7.65 19.24 7.82C19.24 12.98 15.31 18.94 8.13 18.94C5.9 18.94 3.82 18.29 2.07 17.17C2.39 17.21 2.69 17.22 3.02 17.22C4.86 17.22 6.55 16.6 7.9 15.54C6.18 15.51 4.73 14.38 4.23 12.82C4.48 12.86 4.73 12.89 4.99 12.89C5.35 12.89 5.7 12.84 6.03 12.75C4.23 12.39 2.88 10.8 2.88 8.89V8.84C3.4 9.13 3.99 9.31 4.62 9.33C3.56 8.62 2.86 7.41 2.86 6.04C2.86 5.31 3.06 4.64 3.4 4.05C5.34 6.43 8.23 7.98 11.48 8.15C11.41 7.86 11.37 7.56 11.37 7.25C11.37 5.05 13.15 3.27 15.35 3.27C16.5 3.27 17.54 3.76 18.27 4.54C19.17 4.37 20.02 4.03 20.78 3.58C20.48 4.51 19.84 5.28 19.02 5.77C19.82 5.68 20.59 5.46 21.31 5.15C20.77 5.95 20.06 6.66 19.23 7.31Z" />
    </svg>
  );
}

export function MessengerIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12 2C6.48 2 2 6.15 2 11.28C2 14.21 3.46 16.82 5.75 18.52V22L9.1 20.16C10.02 20.42 10.99 20.56 12 20.56C17.52 20.56 22 16.41 22 11.28C22 6.15 17.52 2 12 2ZM13 13.82L10.45 11.1L5.48 13.82L10.95 8.02L13.55 10.74L18.46 8.02L13 13.82Z" />
    </svg>
  );
}
