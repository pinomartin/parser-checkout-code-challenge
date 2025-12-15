import { Colors } from "./Colors";

const PAYMENT_RESULTS = {
  success: {
    iconName: "checkmark.circle.fill" as const,
    title: "Payment Successful",
    color: "green" as const,
    description: "Thank you for your payment",
  },
  failure: {
    iconName: "xmark.circle.fill" as const,
    title: "Payment Failed",
    color: "red" as const,
    description: "Something went wrong",
  },
  pending: {
    iconName: "questionmark.circle.fill" as const,
    title: "Payment Pending",
    color: Colors.light.tint,
    description: "Please wait while we process your payment",
  },
} as const;

export { PAYMENT_RESULTS };
