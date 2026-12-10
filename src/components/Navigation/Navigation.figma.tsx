import { figma } from "@figma/code-connect";
import { Navigation } from "./Navigation";

figma.connect(Navigation, "https://www.figma.com/design/WM5rHgc1kl4nU6BdVgNhhm/Airbnb-UI-Kit--Community-?node-id=246:7393", {
  props: {
    type: figma.enum("Type", {
      "Main Navigation": "Main Navigation",
      "Expanded Stays Navigation": "Expanded Stays Navigation",
    }),
  },
  example: ({ type }) => <Navigation type={type} />,
});
