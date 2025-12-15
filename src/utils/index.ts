import Fontisto from "@expo/vector-icons/build/Fontisto";

const getCardType = (
  cardNumber: string
): { iconName: keyof typeof Fontisto.glyphMap; color: string } | undefined => {
  if (cardNumber.startsWith("4"))
    return { iconName: "visa", color: "#007AFF" } as const;
  if (cardNumber.startsWith("5"))
    return { iconName: "mastercard", color: "darkorange" } as const;
  if (cardNumber.startsWith("3"))
    return { iconName: "american-express", color: "red" } as const;
};

export { getCardType };
