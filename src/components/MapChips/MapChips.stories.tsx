import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { expect } from "@storybook/test";
import { within, userEvent } from "@storybook/test";
import { MapChips } from "./MapChips";

const meta = {
  title: "Components/MapChips",
  component: MapChips,
  tags: ["autodocs"],
  args: {
    chips: ["Hotels", "Motel", "Guesthouse", "Resort"],
    selected: 0,
    onSelect: fn(),
  },
} satisfies Meta<typeof MapChips>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-map-chips")).toBeInTheDocument();
  },
};

export const Selected: Story = {
  args: { selected: 2 },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByTestId("chip-2");
    await userEvent.click(chip);
    await expect(args.onSelect).toHaveBeenCalledWith(2);
  },
};

export const ManyChips: Story = {
  args: {
    chips: ["Beach", "Mountain", "City", "Countryside", "Desert", "Forest", "Island"],
    selected: 0,
  },
};

/** Figma Chips section — both rows. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div>
        <div style={{ fontSize: 12, color: "var(--color-neutral-07)", marginBottom: 8 }}>Chips</div>
        <MapChips chips={["Tag 1", "Tag 2", "Tag 3", "Tag 4", "Tag 5"]} selected={0} />
      </div>
      <div>
        <div style={{ fontSize: 12, color: "var(--color-neutral-07)", marginBottom: 8 }}>Map Chips</div>
        <MapChips chips={["Hotels", "Motel", "Guesthouse", "Resort", "Cabins", "Villas"]} selected={0} />
      </div>
    </div>
  ),
};
