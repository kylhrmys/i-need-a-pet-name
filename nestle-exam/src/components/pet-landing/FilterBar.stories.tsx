import { useState, type ComponentProps } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import type { FilterGroup } from "../../stores/usePetLandingStore";
import { FilterBar } from "./FilterBar";
import {
  categoriesByFilter,
  fallbackCategoryLabels,
  filters,
} from "./constants";
import { getCategoryLabel } from "./helpers";

type FilterBarStoryProps = ComponentProps<typeof FilterBar>;

function InteractiveFilterBar(args: FilterBarStoryProps) {
  const [selectedFilter, setSelectedFilter] = useState<FilterGroup>(
    args.selectedFilter,
  );
  const [openFilterGroup, setOpenFilterGroup] = useState<FilterGroup | null>(
    args.openFilterGroup,
  );
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<string[]>(
    args.selectedCategoryIds,
  );

  const visibleCategoryOptions = openFilterGroup
    ? categoriesByFilter[openFilterGroup]
    : [];

  return (
    <FilterBar
      {...args}
      selectedFilter={selectedFilter}
      openFilterGroup={openFilterGroup}
      visibleCategoryOptions={visibleCategoryOptions}
      selectedCategoryIds={selectedCategoryIds}
      onFilterClick={(filter) => {
        setSelectedFilter(filter);
        setOpenFilterGroup((currentValue) =>
          currentValue === filter ? null : filter,
        );
      }}
      onCategoryToggle={(categoryId) => {
        setSelectedCategoryIds((currentValue) =>
          currentValue.includes(categoryId)
            ? currentValue.filter((currentId) => currentId !== categoryId)
            : [...currentValue, categoryId],
        );
      }}
    />
  );
}

const famousCategoryIds = categoriesByFilter.Famous;

const meta = {
  title: "Pet Landing/Filter Bar",
  component: FilterBar,
  parameters: {
    layout: "fullscreen",
  },
  args: {
    filters: [...filters],
    selectedFilter: "Famous",
    openFilterGroup: "Famous",
    visibleCategoryOptions: famousCategoryIds,
    selectedCategoryIds: [famousCategoryIds[1]],
    categoryLabelMap: fallbackCategoryLabels,
    onFilterClick: () => undefined,
    onCategoryToggle: () => undefined,
    getCategoryLabel,
  },
  render: (args) => <InteractiveFilterBar {...args} />,
} satisfies Meta<typeof FilterBar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Interactive: Story = {};
