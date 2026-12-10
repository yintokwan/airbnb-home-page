import type { Meta, StoryObj } from "@storybook/react";

const meta = {
  title: "Foundation/Color Palette",
  parameters: { layout: "fullscreen", options: { showPanel: false } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const PALETTE_CATEGORIES = [
  {
    title: "Shades",
    colors: [
      { name: "Shade 01", hex: "#FFFFFF" },
      { name: "Shade 02", hex: "#222222" },
      { name: "Shade 02 - 5%", hex: "#222222" },
      { name: "Shade 02 - 30%", hex: "#222222" },
    ],
  },
  {
    title: "Neutrals",
    colors: [
      { name: "Neutral 01", hex: "#F7F7F7" },
      { name: "Neutral 02", hex: "#EBEBEB" },
      { name: "Neutral 03", hex: "#DDDDDD" },
      { name: "Neutral 04", hex: "#D3D3D3" },
      { name: "Neutral 05", hex: "#C2C2C2" },
      { name: "Neutral 06", hex: "#B0B0B0" },
      { name: "Neutral 07", hex: "#717171" },
      { name: "Neutral 08", hex: "#5E5E5E" },
    ],
  },
  {
    title: "Primary",
    colors: [
      { name: "Primary 01", hex: "#F6475F" },
      { name: "Primary 02", hex: "#FF385C" },
    ],
  },
  {
    title: "Error",
    colors: [
      { name: "Error 01", hex: "#FEF8F6" },
      { name: "Error 02", hex: "#C13515" },
    ],
  },
  {
    title: "Accents",
    colors: [
      { name: "Accent 01", hex: "#F6D7DF" },
      { name: "Accent 02", hex: "#D03660" },
      { name: "Discount", hex: "#008A05" },
      { name: "Link", hex: "#004CC4" },
    ],
  },
  {
    title: "Gradients",
    colors: [
      { name: "Gradient 01", hex: null },
      { name: "Gradient 02", hex: null },
      { name: "Gradient 03", hex: null },
    ],
  },
];

function PalettePage() {
  return (
    <div style={{ padding: "32px 48px", maxWidth: 1200, fontFamily: "var(--font-sans, system-ui)", background: "#FFFFFF", minHeight: "100vh" }}>
      <h1 style={{ fontSize: 24, fontWeight: 590, color: "#222222", marginBottom: 8 }}>Colors</h1>
      <p style={{ fontSize: 14, color: "#717171", marginBottom: 40 }}>
        Color palette from the Figma design file. Each swatch shows the role name and hex value.
      </p>
      {PALETTE_CATEGORIES.map((cat) => (
        <div key={cat.title} style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: 18, fontWeight: 590, color: "#222222", marginBottom: 12 }}>{cat.title}</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
            {cat.colors.map((c) => (
              <div key={c.name} style={{ width: 156 }}>
                <div
                  style={{
                    width: 156,
                    height: 64,
                    borderRadius: 8,
                    backgroundColor: c.hex ?? undefined,
                    border: c.hex ? "1px solid #DDDDDD" : "1px dashed #DDDDDD",
                    display: c.hex ? undefined : "grid",
                    placeItems: c.hex ? undefined : "center",
                    fontSize: c.hex ? undefined : 11,
                    color: "#717171",
                    boxSizing: "border-box",
                  }}
                >
                  {c.hex ? undefined : "N/A"}
                </div>
                <div style={{ marginTop: 4, fontSize: 12, fontWeight: 500, color: "#222222" }}>{c.name}</div>
                <div style={{ fontSize: 12, color: "#717171" }}>{c.hex ?? "\u2014"}</div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export const Palette: Story = {
  name: "Palette",
  render: () => <PalettePage />,
};
