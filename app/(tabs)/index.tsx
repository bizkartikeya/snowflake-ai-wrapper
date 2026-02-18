import React, { useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { WebView } from "react-native-webview";

export default function App() {
  const [showPowerBI, setShowPowerBI] = useState(true);

  const SNOWFLAKE_URL =
    "https://app-indigo-edhpprod.privatelink.snowflakecomputing.com/indigo/edhpprod/#/ai";
  const POWER_BI_URL = "https://app.powerbi.com";

  return (
    <View style={styles.container}>
      {/* 🔹 40% Snowflake */}
      <View style={styles.snowflakeContainer}>
        <WebView
          source={{ uri: SNOWFLAKE_URL }}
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

      {/* 🔹 60% PowerBI */}
      {showPowerBI && (
        <View style={styles.powerBIContainer}>
          {/* Close Button */}
          <TouchableOpacity
            style={styles.closeBtn}
            onPress={() => setShowPowerBI(false)}
          >
            <Text style={styles.closeText}>Close PowerBI</Text>
          </TouchableOpacity>

          <WebView
            source={{ uri: POWER_BI_URL }}
            javaScriptEnabled
            domStorageEnabled
            startInLoadingState
            style={{ flex: 1 }}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
  },

  snowflakeContainer: {
    flex: 4, // 40%
  },

  powerBIContainer: {
    flex: 6, // 60%
  },

  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  closeBtn: {
    height: 45,
    backgroundColor: "#29B5E8",
    justifyContent: "center",
    alignItems: "center",
  },

  closeText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
