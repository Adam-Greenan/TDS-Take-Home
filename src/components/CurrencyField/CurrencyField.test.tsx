import React, { ReactNode } from "react";
import { render } from "@testing-library/react-native";
import { CurrencyField, ICurrencyFieldProps } from "./CurrencyField";

describe("Given a CurrencyField", () => {
  const make = (
    props: ICurrencyFieldProps,
    children: ReactNode | null = null,
  ): React.ReactElement => {
    return <CurrencyField {...props}>{children}</CurrencyField>;
  };

  describe("then rendering", () => {
    const tree = render(make({}));

    it("should match snapshot", () => {
      expect(tree).toMatchSnapshot();
    });
  });
});
