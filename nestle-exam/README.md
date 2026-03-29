# Pet Names Landing Page

A responsive pet naming experience built with React, TypeScript, Vite, Zustand, and Tailwind CSS.

## Setup

### Prerequisites

- Node.js
- npm

### Install and run

```bash
npm install
npm run dev
```

### Useful scripts

```bash
npm run build
npm run lint
npm run test
npm run storybook
npm run build-storybook
```

## Architecture

- [src/components/PetNamesLanding.tsx](src/components/PetNamesLanding.tsx) is the main container that coordinates fetching, filtering, selection, and layout state.
- Reusable presentational UI is split into focused components under [src/components/pet-landing](src/components/pet-landing).
- Global filter state is managed with Zustand in [src/stores/usePetLandingStore.ts](src/stores/usePetLandingStore.ts).
- Data fetching and caching live in [src/actions/petNames.ts](src/actions/petNames.ts) and [src/actions/referenceData.ts](src/actions/referenceData.ts).
- Shared domain types live in [src/types/pet.ts](src/types/pet.ts).
- Filtering logic is isolated in [src/utils/petNameFilters.ts](src/utils/petNameFilters.ts) and covered by [src/utils/petNameFilters.test.ts](src/utils/petNameFilters.test.ts).

## Assumptions

- Local JSON files in `public/` are the source of truth for names, letters, and categories.
- Alphabet selection is the main discovery flow, so names are loaded only after a letter is selected.
- Related names are derived from the currently filtered result set.
- Minor UI refinements were acceptable if they improved usability while keeping the intended design direction.

## Notes

- The UI was refined for desktop and tablet responsiveness.
- Names are lazy-loaded and cached in memory for a lighter initial load.
- Storybook is included for isolated component review.
