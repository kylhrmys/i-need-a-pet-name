# Pet Names Landing Page

A responsive pet naming experience built with React, TypeScript, Vite, Zustand, and Tailwind CSS.

The app lets users:

- choose pet gender (`Male`, `Female`, `Both`)
- browse names alphabetically
- filter names by category groups
- view additional details for a selected name
- see related names

## Tech Stack

- React with Hooks
- TypeScript
- Zustand for state management
- Vite
- Tailwind CSS
- ESLint
- Vitest for automated testing

## Setup

### Requirements

- Node.js
- npm

### Install dependencies

```bash
npm install
```

### Start development server

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

### Run linting

```bash
npm run lint
```

### Run tests

```bash
npm run test
```

## Project Structure

```text
src/
  actions/
    petNames.ts
    referenceData.ts
  components/
    ErrorBoundary.tsx
    PetNamesLanding.tsx
    pet-landing/
      AlphabetBar.tsx
      FilterBar.tsx
      GenderSelector.tsx
      HeroState.tsx
      NameDetailsPanel.tsx
      NameNavigation.tsx
      NameScroller.tsx
      constants.ts
      helpers.ts
      icons.tsx
  stores/
    usePetLandingStore.ts
  utils/
    petNameFilters.ts
    petNameFilters.test.ts
  App.tsx
  index.css
  main.tsx
```

## Architecture

### UI layer

- The main experience is rendered from [src/components/PetNamesLanding.tsx](src/components/PetNamesLanding.tsx).
- The landing page now acts as a container component.
- Presentational UI is split into smaller components under [src/components/pet-landing](src/components/pet-landing).
- [src/components/ErrorBoundary.tsx](src/components/ErrorBoundary.tsx) provides a safe fallback UI for unexpected runtime failures.

### State management

- Global filter state lives in [src/stores/usePetLandingStore.ts](src/stores/usePetLandingStore.ts).
- Zustand manages:
  - selected gender
  - selected filter group
  - expanded filter group
  - selected category IDs
  - selected letter

### Data layer

- [src/actions/petNames.ts](src/actions/petNames.ts) loads and caches pet names.
- [src/actions/referenceData.ts](src/actions/referenceData.ts) loads and caches letters and categories.
- API data is served from local JSON files in `public/`.

### Business logic

- [src/utils/petNameFilters.ts](src/utils/petNameFilters.ts) contains reusable name filtering logic.
- This logic is covered by automated tests in [src/utils/petNameFilters.test.ts](src/utils/petNameFilters.test.ts).

## Performance Strategy

This project uses **lazy loading for names**:

- pet names are not requested on initial page load
- names are fetched only after a user selects a letter
- fetched results are cached in memory to avoid repeat network work

This keeps the initial experience lighter while preserving fast follow-up interactions.

## Responsive Behavior

The UI is designed for desktop and tablet layouts, with responsive spacing and typography adjustments for smaller screens.

## Accessibility Notes

The app includes:

- semantic `button` elements for interactive controls
- `aria-pressed` for alphabet selection
- `aria-expanded` for filter expansion state
- `aria-label` for navigation and share buttons

## Testing

Automated coverage currently includes business-logic testing for name filtering:

- filters by letter
- filters by gender
- filters by selected categories

## Assumptions

- The provided JSON files in `public/` are the source of truth for names, categories, and letters.
- Alphabet browsing is the primary discovery flow, so names are only fetched when a letter is selected.
- Related names are currently derived from the filtered result set.
- The current UI prioritizes desktop and tablet behavior as required.

## Git Workflow Recommendation

For safe iteration:

1. make one small change
2. run tests / build / lint
3. commit the verified step

Suggested validation sequence:

```bash
npm run test && npm run build && npm run lint
```

## Status Against Requirements

### Core requirements

- React with Hooks ✅
- TypeScript ✅
- State management ✅
- npm / Node.js ✅
- Git-ready project ✅
- At least one automated test ✅

### Functional requirements

- Pet gender selection ✅
- Category filtering ✅
- Alphabetical filtering / searching flow ✅
- Name details with description ✅
- Related names ✅
- Responsive layout ✅

### UX / UI

- Base styling adapted ✅
- Performance optimization via lazy loading ✅

### Code organization

- Clear separation of UI, store, actions, and utilities ✅
- Readable and maintainable structure ✅
