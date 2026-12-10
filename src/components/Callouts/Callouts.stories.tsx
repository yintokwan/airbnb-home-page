import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Callouts } from "./Callouts";

const meta = {
  title: "Components/Callouts",
  component: Callouts,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: { children: "This is a callout message." },
} satisfies Meta<typeof Callouts>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Info: Story = {
  args: { variant: "info", children: "Your trip is confirmed. Check your email for details." },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-callouts")).toBeInTheDocument();
  },
};

export const Success: Story = {
  args: { variant: "success", children: "Earn 5% cashback on your next booking." },
};

export const Warning: Story = {
  args: { variant: "warning", children: "Update your payment method to avoid interruption." },
};

export const Error: Story = {
  args: { variant: "error", children: "This booking has been cancelled." },
};

/** All Figma variants side by side. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 400 }}>
      <Callouts variant="info">Your trip is confirmed. Check your email for details.</Callouts>
      <Callouts variant="success">Earn 5% cashback on your next booking.</Callouts>
      <Callouts variant="warning">Update your payment method to avoid interruption.</Callouts>
      <Callouts variant="error">This booking has been cancelled.</Callouts>
    </div>
  ),
};
