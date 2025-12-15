import { Pressable, StyleSheet } from "react-native";
import {
  NavigationProp,
  RouteProp,
  useNavigation,
} from "@react-navigation/native";
import Animated, { BounceIn, FadeIn } from "react-native-reanimated";
import { RootParamList } from "@/navigation";
import { IconSymbol } from "@/components/IconSymbol";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { Colors } from "@/constants/Colors";
import { PAYMENT_RESULTS } from "@/constants/Payments";
import { APP_ROUTES } from "../routes";

function ResultPayment({
  route,
}: Readonly<{ route: RouteProp<RootParamList, "ResultPayment"> }>) {
  const navigation = useNavigation<NavigationProp<RootParamList>>();
  const { status } = route.params;
  const resultUI = PAYMENT_RESULTS[status];

  const resetToHome = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: APP_ROUTES.HOME }],
    });
  };

  return (
    <ThemedView style={styles.container}>
      <Animated.View
        entering={BounceIn.delay(1000)}
        style={styles.animatedContainer}
      >
        <IconSymbol name={resultUI.iconName} size={64} color={resultUI.color} />
        <ThemedText type="title">{resultUI.title}</ThemedText>
        <Animated.View exiting={FadeIn.delay(1000)}>
          <ThemedText type="default">{resultUI.description}</ThemedText>
          <Pressable onPress={resetToHome} style={styles.button}>
            <ThemedText type="default" style={styles.buttonText}>
              Go to Home
            </ThemedText>
          </Pressable>
        </Animated.View>
      </Animated.View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  animatedContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 24,
  },
  button: {
    marginVertical: 16,
    padding: 16,
    borderRadius: 16,
    backgroundColor: Colors.light.tint,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    color: Colors.light.background,
  },
});

export { ResultPayment };
