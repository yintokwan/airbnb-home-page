import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Card } from "./Card";

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: { children: "Card content" },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ width: "100%", height: 180, background: "var(--color-neutral-02)", borderRadius: "calc(var(--spacing) * 2)" }} />
        <div style={{ padding: "0 calc(var(--spacing) * 3)" }}>
          <div style={{ fontWeight: 590, fontSize: 16 }}>Groveland, California</div>
          <div style={{ fontSize: 14, color: "var(--color-neutral-07)" }}>Yosemite National Park</div>
          <div style={{ fontSize: 14, color: "var(--color-neutral-07)" }}>Oct 23-28</div>
          <div style={{ fontWeight: 590, fontSize: 14 }}>$289 night</div>
          <div style={{ fontSize: 14 }}>★ 4.91</div>
        </div>
      </div>
    ),
    style: { width: 303 },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeInTheDocument();
  },
};

export const SmallCard: Story = {
  args: {
    children: (
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ width: "100%", height: 140, background: "var(--color-neutral-02)", borderRadius: "calc(var(--spacing) * 2)" }} />
        <div style={{ padding: "0 calc(var(--spacing) * 3) calc(var(--spacing) * 3)" }}>
          <div style={{ fontWeight: 590, fontSize: 16 }}>Malibu, California</div>
          <div style={{ fontSize: 14, color: "var(--color-neutral-07)" }}>Oct 23-28 · $450 night</div>
          <div style={{ fontSize: 14 }}>★ 4.95</div>
        </div>
      </div>
    ),
    style: { width: 319 },
  },
};

export const WideCard: Story = {
  args: {
    children: (
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ width: "100%", height: 280, background: "var(--color-neutral-02)", borderRadius: "calc(var(--spacing) * 2)" }} />
        <div style={{ padding: "0 calc(var(--spacing) * 3) calc(var(--spacing) * 3)" }}>
          <div style={{ fontWeight: 590, fontSize: 16 }}>Sedona, Arizona</div>
          <div style={{ fontSize: 14, color: "var(--color-neutral-07)" }}>Coconino County · Sep 1-6</div>
          <div style={{ fontWeight: 590, fontSize: 14 }}>$410 night</div>
          <div style={{ fontSize: 14 }}>★ 4.97</div>
        </div>
      </div>
    ),
    style: { width: 477 },
  },
};

/** All Figma card sizes side by side. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => {
    const sizes = [
      { width: 303, height: 387, label: "303×387" },
      { width: 319, height: 268, label: "319×268" },
      { width: 324, height: 429, label: "324×429" },
      { width: 327, height: 289, label: "327×289" },
      { width: 373, height: 532, label: "373×532" },
      { width: 477, height: 509, label: "477×509" },
    ];
    return (
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "flex-start" }}>
        {sizes.map((s) => (
          <div key={s.label} style={{ textAlign: "center" }}>
            <Card style={{ width: s.width, minHeight: s.height }}>
              <div style={{ width: "100%", flex: 1, background: "var(--color-neutral-02)", borderRadius: "calc(var(--spacing) * 2)", minHeight: s.height * 0.6 }} />
              <div style={{ padding: "calc(var(--spacing) * 2) calc(var(--spacing) * 3)" }}>
                <div style={{ fontWeight: 590, fontSize: 16 }}>Example Location</div>
                <div style={{ fontSize: 14, color: "var(--color-neutral-07)" }}>Date range</div>
                <div style={{ fontWeight: 590, fontSize: 14 }}>$289 night</div>
                <div style={{ fontSize: 14 }}>★ 4.91</div>
              </div>
            </Card>
            <div style={{ fontSize: 12, color: "var(--color-neutral-07)", marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </div>
    );
  },
};
