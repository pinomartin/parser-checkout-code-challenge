import React from "react";
import { render } from "@testing-library/react-native";
import { Text } from "react-native";
import { ThemedView } from "../ThemedView";
import * as useThemeColorModule from "@/hooks/useThemeColor";

jest.mock("@/hooks/useThemeColor");

describe("ThemedView", () => {
  beforeEach(() => {
    (useThemeColorModule.useThemeColor as jest.Mock).mockReturnValue("#FFFFFF");
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe("Happy Path - Rendering", () => {
    it("should render children", () => {
      const { getByText } = render(
        <ThemedView>
          <Text>Child Content</Text>
        </ThemedView>
      );

      expect(getByText("Child Content")).toBeTruthy();
    });

    it("should apply theme background color from useThemeColor hook", () => {
      (useThemeColorModule.useThemeColor as jest.Mock).mockReturnValue(
        "#0000FF"
      );

      const { getByTestId } = render(
        <ThemedView testID="themed-view">
          <Text>Test</Text>
        </ThemedView>
      );
      const view = getByTestId("themed-view");

      expect(view.props.style).toContainEqual({ backgroundColor: "#0000FF" });
    });

    it("should pass lightColor and darkColor to useThemeColor hook", () => {
      render(
        <ThemedView lightColor="#FFFFFF" darkColor="#000000">
          <Text>Test</Text>
        </ThemedView>
      );

      expect(useThemeColorModule.useThemeColor).toHaveBeenCalledWith(
        { light: "#FFFFFF", dark: "#000000" },
        "background"
      );
    });
  });

  describe("Edge Cases", () => {
    it("should render without children", () => {
      const { getByTestId } = render(<ThemedView testID="empty-view" />);

      expect(getByTestId("empty-view")).toBeTruthy();
    });

    it("should merge custom styles with backgroundColor", () => {
      const customStyle = { padding: 20, margin: 10 };
      const { getByTestId } = render(
        <ThemedView testID="styled-view" style={customStyle}>
          <Text>Test</Text>
        </ThemedView>
      );
      const view = getByTestId("styled-view");

      expect(view.props.style).toContainEqual(customStyle);
      expect(view.props.style).toContainEqual({ backgroundColor: "#FFFFFF" });
    });

    it("should pass additional View props", () => {
      const { getByTestId } = render(
        <ThemedView testID="custom-view" accessibilityLabel="Test View">
          <Text>Test</Text>
        </ThemedView>
      );
      const view = getByTestId("custom-view");

      expect(view.props.accessibilityLabel).toBe("Test View");
    });

    it("should render without lightColor or darkColor", () => {
      const { getByTestId } = render(
        <ThemedView testID="default-view">
          <Text>Test</Text>
        </ThemedView>
      );

      expect(getByTestId("default-view")).toBeTruthy();
      expect(useThemeColorModule.useThemeColor).toHaveBeenCalledWith(
        { light: undefined, dark: undefined },
        "background"
      );
    });

    it("should render multiple children", () => {
      const { getByText } = render(
        <ThemedView>
          <Text>First Child</Text>
          <Text>Second Child</Text>
        </ThemedView>
      );

      expect(getByText("First Child")).toBeTruthy();
      expect(getByText("Second Child")).toBeTruthy();
    });
  });
});
