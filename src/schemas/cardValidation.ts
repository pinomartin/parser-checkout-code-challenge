import { z } from "zod";

// Luhn algorithm for card number validation
function luhnCheck(cardNumber: string): boolean {
  const digits = cardNumber.replaceAll(/\D/g, "");
  let sum = 0;
  let isEven = false;

  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = Number.parseInt(digits[i], 10);

    if (isEven) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }

    sum += digit;
    isEven = !isEven;
  }

  return sum % 10 === 0;
}

export const cardValidationSchema = z
  .object({
    cardNumber: z
      .string()
      .min(1, "Card number is required")
      .refine(
        (val) => val.replaceAll(/\s/g, "").length >= 13,
        "Card number must be at least 13 digits"
      )
      .refine(
        (val) => val.replaceAll(/\s/g, "").length <= 19,
        "Card number must be at most 19 digits"
      )
      .refine(
        (val) => /^\d+$/.test(val.replaceAll(/\s/g, "")),
        "Card number must contain only digits"
      )
      .refine(
        (val) => luhnCheck(val.replaceAll(/\s/g, "")),
        "Invalid card number"
      ),

    expirationMonth: z
      .string()
      .min(1, "Month is required")
      .refine((val) => /^\d{2}$/.test(val), "Month must be 2 digits")
      .refine((val) => {
        const month = Number.parseInt(val, 10);
        return month >= 1 && month <= 12;
      }, "Month must be between 01 and 12"),

    expirationYear: z
      .string()
      .min(1, "Year is required")
      .refine((val) => /^\d{4}$/.test(val), "Year must be 4 digits")
      .refine((val) => {
        const year = Number.parseInt(val, 10);
        const currentYear = new Date().getFullYear();
        return year >= currentYear && year <= currentYear + 20;
      }, "Year must be current year or future (max 20 years)"),

    cvv: z
      .string()
      .min(1, "CVV is required")
      .refine((val) => /^\d{3,4}$/.test(val), "CVV must be 3 or 4 digits"),
  })
  .refine(
    (data) => {
      // Additional validation: check if card is not expired
      const month = Number.parseInt(data.expirationMonth, 10);
      const year = Number.parseInt(data.expirationYear, 10);
      const now = new Date();
      const currentYear = now.getFullYear();
      const currentMonth = now.getMonth() + 1;

      if (year > currentYear) return true;
      if (year === currentYear && month >= currentMonth) return true;
      return false;
    },
    {
      message: "Card has expired",
      path: ["expirationMonth"],
    }
  );

export type CardFormData = z.infer<typeof cardValidationSchema>;
