import type { Meta, StoryObj } from "@storybook/react-native";
import { ConverterScreen } from "./ConverterScreen";

const meta: Meta<typeof ConverterScreen> = {
  title: "Screens/ConverterScreen",
  component: ConverterScreen,
};

export default meta;

type Story = StoryObj<typeof ConverterScreen>;

export const Default: Story = {
  args: {},
};
