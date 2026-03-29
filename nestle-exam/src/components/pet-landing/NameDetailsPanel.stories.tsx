import type { Meta, StoryObj } from "@storybook/react-vite";
import type { PetName } from "../../actions/petNames";
import { NameDetailsPanel } from "./NameDetailsPanel";

const andromeda: PetName = {
  id: "storybook-andromeda",
  title: "Andromeda",
  gender: ["F"],
  categories: ["019c8a34-35fe-70e0-92dd-bf88d629b6bd"],
  definition:
    "Andromeda means ruler of men and has a dreamy, celestial feel that suits a graceful pet.",
};

const meta = {
  title: "Pet Landing/Name Details Panel",
  component: NameDetailsPanel,
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-2xl px-6 py-12">
        <Story />
      </div>
    ),
  ],
  args: {
    selectedPetName: andromeda,
    selectedCategoryHeading: "Cosmic - Dreamy",
    selectedDefinition:
      "Andromeda means ruler of men and has a dreamy, celestial feel that suits a graceful pet.",
    relatedNames: ["Astra", "Aurora", "Artemis"],
  },
} satisfies Meta<typeof NameDetailsPanel>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const EmptyRelatedNames: Story = {
  args: {
    relatedNames: [],
  },
};
