import { useFocusEffect } from "expo-router";
import React, { useRef } from "react";
import { ActivityIndicator, BackHandler, StyleSheet, View } from "react-native";
import { WebView } from "react-native-webview";

export default function HomeScreen() {
  const webViewRef = useRef<WebView>(null);

  useFocusEffect(
    React.useCallback(() => {
      const subscription = BackHandler.addEventListener(
        "hardwareBackPress",
        () => {
          if (webViewRef.current) {
            webViewRef.current.goBack();
            return true;
          }
          return false;
        },
      );

      return () => subscription.remove();
    }, []),
  );

  return (
    <View style={styles.container}>
      <WebView
        ref={webViewRef}
        source={{
          uri: "https://app-indigo-edhpprod.privatelink.snowflakecomputing.com/indigo/edhpprod/#/ai",
        }}
        javaScriptEnabled
        domStorageEnabled
        startInLoadingState
        renderLoading={() => (
          <View style={styles.loader}>
            <ActivityIndicator size="large" color="#29B5E8" />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
