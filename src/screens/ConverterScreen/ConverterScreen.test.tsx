import React from "react";
import { render, fireEvent, RenderAPI } from "@testing-library/react-native";
import { ConverterScreen, IConverterScreenProps } from "./ConverterScreen";

describe("Given a ConverterScreen", () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  const make = (props: IConverterScreenProps): React.ReactElement => {
    return <ConverterScreen {...props} />
  }

  let tree: RenderAPI;

  beforeEach(() => {
    tree = render(make({}));
    //wait for animation to complete
    jest.advanceTimersByTime(200);
  });

  describe("then rendering", () => {
    it("should match snapshot", () => {
      expect(tree).toMatchSnapshot();
    });
  });
});
