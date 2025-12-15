import { getCardType } from "../index";

describe("getCardType", () => {
  describe("Happy Path - Branch Conditions", () => {
    it("should return Visa for card starting with 4", () => {
      const result = getCardType("4532015112830366");

      expect(result).toEqual({
        iconName: "visa",
        color: "#007AFF",
      });
    });

    it("should return Mastercard for card starting with 5", () => {
      const result = getCardType("5425233430109903");

      expect(result).toEqual({
        iconName: "mastercard",
        color: "darkorange",
      });
    });

    it("should return American Express for card starting with 3", () => {
      const result = getCardType("378282246310005");

      expect(result).toEqual({
        iconName: "american-express",
        color: "red",
      });
    });

    it("should return undefined for unknown card type", () => {
      const result = getCardType("6011111111111117");

      expect(result).toBeUndefined();
    });
  });

  describe("Edge Cases", () => {
    it("should return undefined for empty string", () => {
      const result = getCardType("");

      expect(result).toBeUndefined();
    });

    it("should handle single digit card numbers", () => {
      expect(getCardType("4")).toEqual({ iconName: "visa", color: "#007AFF" });
      expect(getCardType("5")).toEqual({
        iconName: "mastercard",
        color: "darkorange",
      });
      expect(getCardType("3")).toEqual({
        iconName: "american-express",
        color: "red",
      });
    });

    it("should handle card numbers with spaces", () => {
      const result = getCardType("4111 1111 1111 1111");

      expect(result).toEqual({
        iconName: "visa",
        color: "#007AFF",
      });
    });

    it("should return undefined for non-numeric strings", () => {
      const result = getCardType("abcd1234");

      expect(result).toBeUndefined();
    });
  });
});
