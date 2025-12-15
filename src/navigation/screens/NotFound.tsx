import { Text, Button } from "@react-navigation/elements";
import { StyleSheet, View } from "react-native";
import { APP_ROUTES } from "../routes";

export function NotFound() {
  return (
    <View style={styles.container}>
      <Text>404</Text>
      <Button screen={APP_ROUTES.HOME} action={{ type: "reset" }}>
        Go to Payment
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
});
