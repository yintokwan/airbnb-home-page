import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { expect } from "@storybook/test";
import { within, userEvent } from "@storybook/test";
import { Navigation } from "./Navigation";

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  argTypes: {
    type: { control: "inline-radio", options: ["Main Navigation", "Expanded Stays Navigation"] },
  },
  args: { type: "Main Navigation", onSearch: fn(), onUserMenuClick: fn(), onAnywhereClick: fn(), onAnyWeekClick: fn(), onAddGuestsClick: fn() },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Main: Story = { args: { type: "Main Navigation" } };

export const Expanded: Story = { args: { type: "Expanded Stays Navigation" } };

export const SearchClick: Story = {
  args: { type: "Main Navigation" },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("nav-search-button");
    await userEvent.click(button);
    await expect(args.onSearch).toHaveBeenCalled();
  },
};

export const UserMenuClick: Story = {
  args: { type: "Main Navigation" },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("nav-user-menu");
    await userEvent.click(button);
    await expect(args.onUserMenuClick).toHaveBeenCalled();
  },
};
