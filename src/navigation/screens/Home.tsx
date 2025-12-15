import { useMemo, useState } from "react";
import { Alert, Button, Pressable, StyleSheet } from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { NavigationProp, useNavigation } from "@react-navigation/native";
import { createPayment, getToken } from "@/api";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { TextInputMask } from "@/components/TextInputMask";
import { useThemeColor } from "@/hooks/useThemeColor";
import { APP_ROUTES } from "../routes";
import { RootParamList } from "..";
import { getCardType } from "@/utils";
import { cardValidationSchema } from "@/schemas/cardValidation";
import { CreditCardIcon } from "@/components/CreditCardIcon";

export function Home() {
  const bottom = useSafeAreaInsets().bottom;
  const { navigate } = useNavigation<NavigationProp<RootParamList>>();
  const backgroundColor = useThemeColor({}, "background");
  const tintColor = useThemeColor({}, "tint");

  const [cardNumber, setCardNumber] = useState({
    formatted: "",
    original: "",
  });
  const [expirationMonth, setExpirationMonth] = useState("");
  const [expirationYear, setExpirationYear] = useState("");
  const [cvv, setCvv] = useState("");
  const [errors, setErrors] = useState<Record<string, string> | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const cardType = useMemo(
    () => getCardType(cardNumber.original),
    [cardNumber.original]
  );

  const isButtonDisabled =
    !cardNumber.original ||
    !expirationMonth ||
    !expirationYear ||
    !cvv ||
    isSubmitting;

  const validateField = (field: string, value: string) => {
    const fieldSchema =
      cardValidationSchema.shape[
        field as keyof typeof cardValidationSchema.shape
      ];
    if (!fieldSchema) return;

    const result = fieldSchema.safeParse(value);
    if (result.success) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    } else {
      setErrors((prev) => ({
        ...prev,
        [field]: result.error.issues[0]?.message || "",
      }));
    }
  };

  const handlePressPreloadData = () => {
    setCardNumber({
      formatted: "4242 4242 4242 4242",
      original: "4242424242424242",
    });
    setExpirationMonth("06");
    setExpirationYear("2030");
    setCvv("100");
    setErrors(null);
  };

  const handlePay = async () => {
    // Validate form
    const result = cardValidationSchema.safeParse({
      cardNumber: cardNumber.original,
      expirationMonth,
      expirationYear,
      cvv,
    });

    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as string;
        if (field) {
          fieldErrors[field] = issue.message;
        }
      });
      setErrors(fieldErrors);
      Alert.alert("Validation Error", Object.values(fieldErrors)[0]);
      return;
    }

    setIsSubmitting(true);
    setErrors(null);

    try {
      const token = await getToken({
        number: cardNumber.original,
        expiry_month: Number.parseInt(expirationMonth),
        expiry_year: Number.parseInt(expirationYear),
        cvv: cvv,
      });

      const urlPayment = await createPayment({ token });

      if (!urlPayment._links?.redirect?.href) {
        Alert.alert("Error", "No redirect URL received. Please try again.");
        return;
      }

      navigate(APP_ROUTES.SECURE_WEBVIEW, {
        url: urlPayment._links.redirect.href,
      });
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Error processing payment. Please try again.";
      Alert.alert("Error", message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView
      style={[styles.safeAreaContainer, { backgroundColor }]}
      edges={["top", "bottom"]}
    >
      <ThemedView style={styles.container}>
        <ThemedText type="title">Card Data</ThemedText>
        <CreditCardIcon />
        <ThemedView style={styles.formContainer}>
          <TextInputMask
            label="Card Number"
            iconName={cardType?.iconName}
            iconColor={cardType?.color}
            placeholder="Card Number"
            mask="[0000] [0000] [0000] [0000]"
            onChangeText={(formatted, original) => {
              setCardNumber({ formatted, original });
              if (errors?.cardNumber) {
                setErrors((prev) => ({ ...prev, cardNumber: "" }));
              }
            }}
            onBlur={() => validateField("cardNumber", cardNumber.original)}
            value={cardNumber.formatted}
            error={errors?.cardNumber}
          />

          <ThemedView style={styles.rowContainer}>
            <TextInputMask
              label="Expiration"
              mask="[00]"
              placeholder="MM"
              onChangeText={(value) => {
                setExpirationMonth(value);
                if (errors?.expirationMonth) {
                  setErrors((prev) => ({ ...prev, expirationMonth: "" }));
                }
              }}
              onBlur={() => validateField("expirationMonth", expirationMonth)}
              value={expirationMonth}
              error={errors?.expirationMonth}
            />
            <TextInputMask
              label="Date"
              mask="[0000]"
              placeholder="YYYY"
              onChangeText={(value) => {
                setExpirationYear(value);
                if (errors?.expirationYear) {
                  setErrors((prev) => ({ ...prev, expirationYear: "" }));
                }
              }}
              onBlur={() => validateField("expirationYear", expirationYear)}
              value={expirationYear}
              error={errors?.expirationYear}
            />
          </ThemedView>

          <TextInputMask
            label="CVV (Security Code)"
            mask="[000]"
            placeholder="CVV"
            onChangeText={(value) => {
              setCvv(value);
              if (errors?.cvv) {
                setErrors((prev) => ({ ...prev, cvv: "" }));
              }
            }}
            onBlur={() => validateField("cvv", cvv)}
            value={cvv}
            error={errors?.cvv}
          />
        </ThemedView>
      </ThemedView>

      <ThemedView style={[styles.buttonContainer, { bottom }]}>
        <Pressable
          style={[
            styles.button,
            {
              borderColor: tintColor,
              opacity: isButtonDisabled ? 0.5 : 1,
            },
          ]}
          onPress={handlePay}
          disabled={isButtonDisabled}
        >
          <ThemedText
            type="defaultSemiBold"
            style={[styles.buttonText, { color: tintColor }]}
          >
            {isSubmitting ? "Processing..." : "Pay Now"}
          </ThemedText>
        </Pressable>
        <Button
          color={"grey"}
          title="Preload Data"
          onPress={handlePressPreloadData}
        />
      </ThemedView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeAreaContainer: {
    flex: 1,
  },
  container: {
    flex: 0.5,
    justifyContent: "space-around",
    gap: 16,
    paddingHorizontal: 16,
  },
  formContainer: {
    gap: 16,
  },
  rowContainer: {
    flexDirection: "row",
    gap: 8,
  },
  buttonContainer: {
    position: "absolute",
    left: 0,
    right: 0,
    gap: 8,
    paddingHorizontal: 16,
  },
  button: {
    padding: 8,
    borderRadius: 12,
    textAlign: "center",
    backgroundColor: "transparent",
    borderWidth: 2,
  },
  buttonText: {
    textAlign: "center",
    fontWeight: "bold",
  },
});
