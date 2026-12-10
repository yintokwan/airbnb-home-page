import { figma } from "@figma/code-connect";
import { MapChips } from "./MapChips";

figma.connect(MapChips, "https://www.figma.com/design/WM5rHgc1kl4nU6BdVgNhhm/Airbnb-UI-Kit--Community-?node-id=246:6580", {
  example: () => <MapChips chips={["Hotels", "Motel", "Guesthouse", "Resort"]} />,
});
