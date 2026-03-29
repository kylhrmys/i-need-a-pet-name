import type { Preview } from "@storybook/react-vite";
import { MotionConfig } from "framer-motion";
import "../src/index.css";

const preview: Preview = {
  parameters: {
    layout: "fullscreen",
    controls: {
      expanded: true,
    },
    backgrounds: {
      default: "pet-landing",
      values: [
        { name: "pet-landing", value: "#f8f7f3" },
        { name: "white", value: "#ffffff" },
      ],
    },
  },
  decorators: [
    (Story) => (
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-[#f8f7f3] text-[#3b3532]">
          <Story />
        </div>
      </MotionConfig>
    ),
  ],
};

export default preview;
