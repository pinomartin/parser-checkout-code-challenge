import React from "react";
import { render } from "@testing-library/react-native";
import { ThemedText } from "../ThemedText";
import * as useThemeColorModule from "@/hooks/useThemeColor";

jest.mock("@/hooks/useThemeColor");

describe("ThemedText", () => {
  beforeEach(() => {
    (useThemeColorModule.useThemeColor as jest.Mock).mockReturnValue("#000000");
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe("Happy Path - Rendering", () => {
    it("should render text content", () => {
      const { getByText } = render(<ThemedText>Hello World</ThemedText>);

      expect(getByText("Hello World")).toBeTruthy();
    });

    it("should apply theme color from useThemeColor hook", () => {
      (useThemeColorModule.useThemeColor as jest.Mock).mockReturnValue(
        "#FF0000"
      );

      const { getByText } = render(<ThemedText>Test</ThemedText>);
      const text = getByText("Test");

      expect(text.props.style).toContainEqual({ color: "#FF0000" });
    });

    it("should pass lightColor and darkColor to useThemeColor hook", () => {
      render(
        <ThemedText lightColor="#FFFFFF" darkColor="#000000">
          Test
        </ThemedText>
      );

      expect(useThemeColorModule.useThemeColor).toHaveBeenCalledWith(
        { light: "#FFFFFF", dark: "#000000" },
        "text"
      );
    });
  });

  describe("Branch Conditions - Text Types", () => {
    it('should apply default style when type is "default"', () => {
      const { getByText } = render(
        <ThemedText type="default">Test</ThemedText>
      );
      const text = getByText("Test");

      expect(text.props.style).toContainEqual({
        fontSize: 16,
        lineHeight: 24,
      });
    });

    it('should apply title style when type is "title"', () => {
      const { getByText } = render(<ThemedText type="title">Test</ThemedText>);
      const text = getByText("Test");

      expect(text.props.style).toContainEqual({
        fontSize: 32,
        fontWeight: "bold",
        lineHeight: 32,
      });
    });

    it('should apply defaultSemiBold style when type is "defaultSemiBold"', () => {
      const { getByText } = render(
        <ThemedText type="defaultSemiBold">Test</ThemedText>
      );
      const text = getByText("Test");

      expect(text.props.style).toContainEqual({
        fontSize: 16,
        lineHeight: 24,
        fontWeight: "600",
      });
    });

    it('should apply subtitle style when type is "subtitle"', () => {
      const { getByText } = render(
        <ThemedText type="subtitle">Test</ThemedText>
      );
      const text = getByText("Test");

      expect(text.props.style).toContainEqual({
        fontSize: 20,
        fontWeight: "bold",
      });
    });

    it('should apply link style when type is "link"', () => {
      const { getByText } = render(<ThemedText type="link">Test</ThemedText>);
      const text = getByText("Test");

      expect(text.props.style).toContainEqual({
        lineHeight: 30,
        fontSize: 16,
        color: "#0a7ea4",
      });
    });
  });

  describe("Edge Cases", () => {
    it("should use default type when type prop is not provided", () => {
      const { getByText } = render(<ThemedText>Test</ThemedText>);
      const text = getByText("Test");

      expect(text.props.style).toContainEqual({
        fontSize: 16,
        lineHeight: 24,
      });
    });

    it("should merge custom styles with type styles", () => {
      const customStyle = { marginTop: 10, paddingLeft: 5 };
      const { getByText } = render(
        <ThemedText type="default" style={customStyle}>
          Test
        </ThemedText>
      );
      const text = getByText("Test");

      expect(text.props.style).toContainEqual(customStyle);
      expect(text.props.style).toContainEqual({
        fontSize: 16,
        lineHeight: 24,
      });
    });

    it("should pass additional Text props", () => {
      const { getByText } = render(
        <ThemedText testID="custom-text" numberOfLines={2}>
          Test
        </ThemedText>
      );
      const text = getByText("Test");

      expect(text.props.testID).toBe("custom-text");
      expect(text.props.numberOfLines).toBe(2);
    });

    it("should render without lightColor or darkColor", () => {
      const { getByText } = render(<ThemedText>Test</ThemedText>);

      expect(getByText("Test")).toBeTruthy();
      expect(useThemeColorModule.useThemeColor).toHaveBeenCalledWith(
        { light: undefined, dark: undefined },
        "text"
      );
    });
  });
});
