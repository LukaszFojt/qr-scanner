import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import { Stack } from "expo-router";
import Scanner from "../components/Scanner";

export default function Index() {
  const [showScanner, setShowScanner] = useState(false);

  return (
    <>
      <Stack.Screen
        options={{
          title: "QR Scanner",
        }}
      />
      <View style={styles.container}>
        <Scanner
          showScanner={showScanner}
          onStart={() => setShowScanner(true)}
          onStop={() => setShowScanner(false)}
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});