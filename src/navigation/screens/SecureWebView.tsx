import { WebView } from "react-native-webview";
import Constants from "expo-constants";
import { StyleSheet } from "react-native";
import { RouteProp, useRoute } from "@react-navigation/native";
import { RootParamList } from "..";
import { useThemeColor } from "@/hooks/useThemeColor";

function SecureWebView() {
  const backgroundColor = useThemeColor({}, "background");
  const { params } = useRoute<RouteProp<RootParamList, "SecureWebView">>();
  const { url } = params;
  return (
    <WebView
      style={[styles.container, { backgroundColor }]}
      source={{ uri: url }}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Constants.statusBarHeight,
  },
});

export { SecureWebView };

//
// Data to fill: Checkout1!
//
