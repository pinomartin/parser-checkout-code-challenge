import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import { TextInputMask } from "../TextInputMask";
import * as useThemeColorModule from "@/hooks/useThemeColor";

// Mock dependencies
jest.mock("react-native-reanimated", () => {
  const Reanimated = require("react-native-reanimated/mock");
  Reanimated.default.call = () => {};
  return {
    ...Reanimated,
    FadeIn: {
      duration: jest.fn(() => ({})),
    },
    FadeOut: {
      duration: jest.fn(() => ({})),
    },
  };
});

jest.mock("react-native-advanced-input-mask", () => ({
  MaskedTextInput: (props: any) => {
    const { TextInput } = require("react-native");
    return <TextInput {...props} testID="masked-input" />;
  },
}));

jest.mock("@/hooks/useThemeColor");

describe("TextInputMask Component", () => {
  // Setup default mock implementation
  beforeEach(() => {
    (useThemeColorModule.useThemeColor as jest.Mock).mockImplementation(
      (props, colorName) => {
        const colors: Record<string, string> = {
          text: "#000000",
          background: "#FFFFFF",
          icon: "#888888",
        };
        return colors[colorName] || "#000000";
      }
    );
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe("Rendering", () => {
    it("should render without crashing", () => {
      const { getByTestId } = render(
        <TextInputMask mask="[0000] [0000] [0000] [0000]" />
      );
      expect(getByTestId("masked-input")).toBeTruthy();
    });

    it("should render label when provided", () => {
      const labelText = "Card Number";
      render(
        <TextInputMask mask="[0000] [0000] [0000] [0000]" label={labelText} />
      );
      expect(screen.getByText(labelText)).toBeTruthy();
    });

    it("should not render label when not provided", () => {
      const { queryByText } = render(
        <TextInputMask mask="[0000] [0000] [0000] [0000]" />
      );
      // Check that no text elements exist (since no label should be rendered)
      const textElements = queryByText(/.+/);
      expect(textElements).toBeNull();
    });

    it("should render icon when iconName is provided", () => {
      const { UNSAFE_getByType } = render(
        <TextInputMask
          mask="[0000] [0000] [0000] [0000]"
          iconName="credit-card"
          iconColor="#FF0000"
        />
      );
      // The icon should be rendered (Fontisto component)
      expect(
        UNSAFE_getByType(require("@expo/vector-icons/Fontisto").default)
      ).toBeTruthy();
    });

    it("should render error message when error prop is provided", () => {
      const errorMessage = "Invalid card number";
      render(
        <TextInputMask
          mask="[0000] [0000] [0000] [0000]"
          error={errorMessage}
        />
      );
      expect(screen.getByText(errorMessage)).toBeTruthy();
    });

    it("should not render error when error prop is not provided", () => {
      const { queryByText } = render(
        <TextInputMask mask="[0000] [0000] [0000] [0000]" label="Test" />
      );
      // Only the label "Test" should exist, no error
      expect(screen.getByText("Test")).toBeTruthy();
      // Check that only one text element exists
      const allText = screen.UNSAFE_getAllByType(require("react-native").Text);
      expect(allText.length).toBe(1);
    });
  });

  describe("Input Properties", () => {
    it("should apply correct keyboard type", () => {
      const { getByTestId } = render(
        <TextInputMask mask="[0000] [0000] [0000] [0000]" />
      );
      const input = getByTestId("masked-input");
      expect(input.props.keyboardType).toBe("numeric");
    });

    it("should have autocomplete disabled", () => {
      const { getByTestId } = render(
        <TextInputMask mask="[0000] [0000] [0000] [0000]" />
      );
      const input = getByTestId("masked-input");
      expect(input.props.autocomplete).toBe(false);
    });

    it("should allow only numeric keys", () => {
      const { getByTestId } = render(
        <TextInputMask mask="[0000] [0000] [0000] [0000]" />
      );
      const input = getByTestId("masked-input");
      expect(input.props.allowedKeys).toBe("0123456789");
    });
    
  });

  describe("Props Spreading", () => {
    it("should pass mask prop to MaskedTextInput", () => {
      const mask = "[0000] [0000] [0000] [0000]";
      const { getByTestId } = render(<TextInputMask mask={mask} />);
      const input = getByTestId("masked-input");
      expect(input.props.mask).toBe(mask);
    });

    it("should pass placeholder prop", () => {
      const placeholder = "Enter card number";
      const { getByTestId } = render(
        <TextInputMask
          mask="[0000] [0000] [0000] [0000]"
          placeholder={placeholder}
        />
      );
      const input = getByTestId("masked-input");
      expect(input.props.placeholder).toBe(placeholder);
    });

    it("should pass additional props to MaskedTextInput", () => {
      const testID = "custom-test-id";
      const { getByTestId } = render(
        <TextInputMask mask="[0000] [0000] [0000] [0000]" testID={testID} />
      );
      // The masked-input testID is hardcoded in our mock, but the custom testID should also be passed
      const input = getByTestId("masked-input");
      expect(input).toBeTruthy();
    });
  });

  describe("User Interactions", () => {
    it("should call onChangeText when text changes", () => {
      const onChangeTextMock = jest.fn();
      const { getByTestId } = render(
        <TextInputMask
          mask="[0000] [0000] [0000] [0000]"
          onChangeText={onChangeTextMock}
        />
      );
      const input = getByTestId("masked-input");

      fireEvent.changeText(input, "1234567890123456");

      expect(onChangeTextMock).toHaveBeenCalled();
    });

    it("should handle empty input", () => {
      const onChangeTextMock = jest.fn();
      const { getByTestId } = render(
        <TextInputMask
          mask="[0000] [0000] [0000] [0000]"
          onChangeText={onChangeTextMock}
        />
      );
      const input = getByTestId("masked-input");

      fireEvent.changeText(input, "");

      expect(onChangeTextMock).toHaveBeenCalled();
    });
  });

  describe("Icon Rendering", () => {
    it("should render icon with correct name and color", () => {
      const iconName = "credit-card";
      const iconColor = "#FF5733";

      const { UNSAFE_getByType } = render(
        <TextInputMask
          mask="[0000] [0000] [0000] [0000]"
          iconName={iconName}
          iconColor={iconColor}
        />
      );

      const FontistoIcon = require("@expo/vector-icons/Fontisto").default;
      const icon = UNSAFE_getByType(FontistoIcon);

      expect(icon.props.name).toBe(iconName);
      expect(icon.props.color).toBe(iconColor);
      expect(icon.props.size).toBe(20);
    });

    it("should not render icon when iconName is not provided", () => {
      const { UNSAFE_queryByType } = render(
        <TextInputMask mask="[0000] [0000] [0000] [0000]" />
      );

      const FontistoIcon = require("@expo/vector-icons/Fontisto").default;
      const icon = UNSAFE_queryByType(FontistoIcon);

      expect(icon).toBeNull();
    });
  });

  describe("Theme Integration", () => {
    it("should call useThemeColor hook for text color", () => {
      render(<TextInputMask mask="[0000] [0000] [0000] [0000]" />);

      expect(useThemeColorModule.useThemeColor).toHaveBeenCalledWith(
        {},
        "text"
      );
    });

    it("should call useThemeColor hook for background color", () => {
      render(<TextInputMask mask="[0000] [0000] [0000] [0000]" />);

      expect(useThemeColorModule.useThemeColor).toHaveBeenCalledWith(
        {},
        "background"
      );
    });

    it("should call useThemeColor hook for border/icon color", () => {
      render(<TextInputMask mask="[0000] [0000] [0000] [0000]" />);

      expect(useThemeColorModule.useThemeColor).toHaveBeenCalledWith(
        {},
        "icon"
      );
    });
  });

  describe("Error State", () => {
    it("should display error with correct styling", () => {
      const errorMessage = "This field is required";
      const { getByText } = render(
        <TextInputMask
          mask="[0000] [0000] [0000] [0000]"
          error={errorMessage}
        />
      );

      const errorElement = getByText(errorMessage);
      expect(errorElement.props.style).toMatchObject({
        color: "red",
        fontSize: 12,
      });
    });

    it("should show multiple errors separately", () => {
      const error1 = "Error 1";

      const { rerender, getByText, queryByText } = render(
        <TextInputMask mask="[0000] [0000] [0000] [0000]" error={error1} />
      );

      expect(getByText(error1)).toBeTruthy();

      // Update with new error
      const error2 = "Error 2";
      rerender(
        <TextInputMask mask="[0000] [0000] [0000] [0000]" error={error2} />
      );

      expect(getByText(error2)).toBeTruthy();
      expect(queryByText(error1)).toBeNull();
    });
  });

  describe("Accessibility", () => {
    it("should have accessible input field", () => {
      const { getByTestId } = render(
        <TextInputMask mask="[0000] [0000] [0000] [0000]" label="Card Number" />
      );

      const input = getByTestId("masked-input");
      expect(input).toBeTruthy();
    });

    it("should associate label with input semantically", () => {
      const label = "Card Number";
      render(
        <TextInputMask mask="[0000] [0000] [0000] [0000]" label={label} />
      );

      // Both label and input should be rendered
      expect(screen.getByText(label)).toBeTruthy();
      expect(screen.getByTestId("masked-input")).toBeTruthy();
    });
  });
});
