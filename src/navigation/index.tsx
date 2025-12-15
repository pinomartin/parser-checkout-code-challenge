import { createStaticNavigation } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { Home } from "./screens/Home";
import { NotFound } from "./screens/NotFound";
import { ResultPayment } from "./screens/ResultPayment";
import { SecureWebView } from "./screens/SecureWebView";

export type RootParamList = {
  Home: undefined;
  ResultPayment: { status: "success" | "failure" | "pending" };
  SecureWebView: { url: string };
};

const MainStack = createNativeStackNavigator({
  screens: {
    Home: {
      screen: Home,
      options: {
        headerShown: false,
      },
    },
    SecureWebView: {
      screen: SecureWebView,
      options: {
        headerShown: true,
        title: "Checkout",
        headerBackButtonDisplayMode: "minimal",
      },
    },
    ResultPayment: {
      screen: ResultPayment,
      options: {
        headerShown: false,
      },
      linking: {
        path: "resultpayment/:status",
      },
    },
  },
});

const RootStack = createNativeStackNavigator({
  screens: {
    MainStack: {
      screen: MainStack,
      options: {
        headerShown: false,
      },
    },
    NotFound: {
      screen: NotFound,
      options: {
        title: "404",
      },
    },
  },
});

export const Navigation = createStaticNavigation(RootStack);
