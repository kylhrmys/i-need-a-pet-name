import type { Meta, StoryObj } from "@storybook/react-vite";
import { HeroState } from "./HeroState";

const meta = {
  title: "Pet Landing/Hero State",
  component: HeroState,
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-5xl px-6 py-12">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof HeroState>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
