import type { Meta, StoryObj } from "@storybook/react";
import { expect, within, userEvent } from "@storybook/test";
import { RadioButton } from "./RadioButton";

const meta = {
  title: "Components/RadioButton",
  component: RadioButton,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    label: "Choose an option",
    items: [
      { value: "option-1", label: "Option 1" },
      { value: "option-2", label: "Option 2" },
      { value: "option-3", label: "Option 3" },
    ],
    defaultSelected: "option-1",
    orientation: "vertical",
    size: "sm",
  },
  argTypes: {
    label: { control: "text" },
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
    size: { control: "inline-radio", options: ["sm", "lg"] },
  },
} satisfies Meta<typeof RadioButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const VerticalGroup: Story = {
  args: { orientation: "vertical" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByTestId("ds-radiobutton");
    await expect(group).toBeInTheDocument();
    const radios = canvas.getAllByRole("radio");
    await expect(radios).toHaveLength(3);
    await expect(radios[0]).toBeChecked();
    await userEvent.click(radios[1] as HTMLElement);
    await expect(radios[1]).toBeChecked();
    await expect(radios[0]).not.toBeChecked();
  },
};

export const HorizontalGroup: Story = {
  args: { orientation: "horizontal" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-radiobutton")).toBeInTheDocument();
  },
};

export const Small: Story = {
  args: { size: "sm" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const radio = canvas.getAllByRole("radio")[0];
    await expect(radio).toBeInTheDocument();
  },
};

export const Large: Story = {
  args: { size: "lg" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const radio = canvas.getAllByRole("radio")[0];
    await expect(radio).toBeInTheDocument();
  },
};

export const SingleRadio: Story = {
  render: () => <RadioButton label="Accept terms" name="single" />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const radio = canvas.getByRole("radio");
    await expect(radio).toBeInTheDocument();
    await expect(radio).not.toBeChecked();
    await userEvent.click(radio);
    await expect(radio).toBeChecked();
  },
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const radios = canvas.getAllByRole("radio");
    await expect(radios[0]).toBeDisabled();
  },
};

/** All Figma variants side by side — matches the section layout. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", gap: 48, alignItems: "flex-start" }}>
      {/* Left column: standalone radio buttons */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <span style={{ fontSize: 14, color: "#717171" }}>Radio Button</span>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {/* 24px radios (sm) */}
          <RadioButton name="matrix-sm-1" size="sm" />
          <RadioButton name="matrix-sm-2" size="sm" defaultSelected="on" />
          <RadioButton name="matrix-sm-3" size="sm" disabled />
          {/* 32px radios (lg) */}
          <RadioButton name="matrix-lg-1" size="lg" />
          <RadioButton name="matrix-lg-2" size="lg" defaultSelected="on" />
          <RadioButton name="matrix-lg-3" size="lg" disabled />
        </div>
      </div>
      {/* Right column: radio buttons with labels */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <span style={{ fontSize: 14, color: "#717171" }}>Radio Buttons with Labels</span>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <RadioButton
            label="Accommodation type"
            items={[
              { value: "hotel", label: "Hotel" },
              { value: "motel", label: "Motel" },
              { value: "guesthouse", label: "Guesthouse" },
              { value: "resort", label: "Resort" },
            ]}
            defaultSelected="hotel"
            orientation="vertical"
            size="sm"
          />
          <RadioButton
            label="Room type"
            items={[
              { value: "private", label: "Private room" },
              { value: "shared", label: "Shared room" },
              { value: "entire", label: "Entire place" },
            ]}
            defaultSelected="private"
            orientation="vertical"
            size="lg"
          />
        </div>
      </div>
    </div>
  ),
};
