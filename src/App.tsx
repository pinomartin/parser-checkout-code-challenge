import "react-native-reanimated";
import { DarkTheme, DefaultTheme } from "@react-navigation/native";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import * as React from "react";
import { useColorScheme } from "react-native";
import { createURL } from "expo-linking";

import { Colors } from "./constants/Colors";
import { Navigation } from "./navigation";

SplashScreen.preventAutoHideAsync();

export function App() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require("./assets/fonts/SpaceMono-Regular.ttf"),
  });

  const linking = {
    prefixes: [createURL("")],
  };

  if (!loaded) {
    // Async font loading only occurs in development.
    return null;
  }

  console.log(linking, "linking");

  const theme =
    colorScheme === "dark"
      ? {
          ...DarkTheme,
          colors: {
            ...DarkTheme.colors,
            primary: Colors[colorScheme ?? "light"].tint,
          },
        }
      : {
          ...DefaultTheme,
          colors: {
            ...DefaultTheme.colors,
            primary: Colors[colorScheme ?? "light"].tint,
          },
        };

  return (
    <Navigation
      theme={theme}
      linking={linking}
      onStateChange={(state) => {
        console.log(state, "state FROM ON STATE CHANGE");
      }}
      onReady={() => {
        SplashScreen.hideAsync();
      }}
    />
  );
}
