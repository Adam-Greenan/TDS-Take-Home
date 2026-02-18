import React, { ReactNode } from "react";
import { render } from "@testing-library/react-native";
import { CurrencyPicker, ICurrencyPickerProps } from "./CurrencyPicker";

describe("Given a CurrencyPicker", () => {
  const make = (
    props: ICurrencyPickerProps,
    children: ReactNode | null = null,
  ): React.ReactElement => {
    return <CurrencyPicker {...props}>{children}</CurrencyPicker>;
  };

  describe("then rendering", () => {
    const tree = render(make({}));

    it("should match snapshot", () => {
      expect(tree).toMatchSnapshot();
    });
  });
});
