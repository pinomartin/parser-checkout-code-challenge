import { StyleSheet, View } from "react-native";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";
import Fontisto from "@expo/vector-icons/Fontisto";
import {
  MaskedTextInput,
  MaskedTextInputProps,
} from "react-native-advanced-input-mask";
import { ThemedText } from "./ThemedText";
import { Colors } from "@/constants/Colors";
import { useThemeColor } from "@/hooks/useThemeColor";
import { ThemedView } from "./ThemedView";

const TextInputMask = ({
  iconName,
  iconColor,
  label,
  error,
  ...props
}: MaskedTextInputProps & {
  iconName?: keyof typeof Fontisto.glyphMap;
  iconColor?: string;
  label?: string;
  error?: string;
}) => {
  const color = useThemeColor({}, "text");
  const backgroundColor = useThemeColor({}, "background");
  const borderColor = useThemeColor({}, "icon");

  const onChangeText = (formatted: string, original: string) => {
    return { formatted, original };
  };

  return (
    <View style={styles.mainContainer}>
      {label && (
        <ThemedText type="defaultSemiBold" style={styles.textInputPlaceholder}>
          {label}
        </ThemedText>
      )}
      <View style={styles.textInputContainer}>
        {iconName && (
          <Animated.View
            entering={FadeIn.duration(1000)}
            exiting={FadeOut.duration(1000)}
            style={styles.textInputIcon}
          >
            <Fontisto name={iconName} size={20} color={iconColor} />
          </Animated.View>
        )}
        <MaskedTextInput
          style={[
            styles.textInput,
            {
              color,
              backgroundColor,
              borderColor: error ? "red" : borderColor,
            },
          ]}
          placeholderTextColor={borderColor}
          autocomplete={false}
          keyboardType="numeric"
          allowedKeys="0123456789"
          onChangeText={onChangeText}
          {...props}
        />
      </View>
      <ThemedView style={styles.errorContainer}>
        {error && (
          <Animated.Text
            entering={FadeIn.duration(1000)}
            exiting={FadeOut.duration(1000)}
            style={styles.errorText}
          >
            {error}
          </Animated.Text>
        )}
      </ThemedView>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    gap: 4,
    flexDirection: "column",
  },
  textInputContainer: {
    position: "relative",
    gap: 8,
    alignItems: "center",
    flexDirection: "row",
  },
  textInput: {
    flexGrow: 1,
    borderWidth: 1,
    borderColor: Colors.light.icon,
    padding: 16,
    borderRadius: 12,
  },
  textInputPlaceholder: {
    fontSize: 12,
  },
  textInputIcon: {
    position: "absolute",
    right: 7,
    zIndex: 90,
  },
  errorText: {
    color: "red",
    fontSize: 12,
  },
  errorContainer: {
    height: 20,
  },
});

export { TextInputMask };
