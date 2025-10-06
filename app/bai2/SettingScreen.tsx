import { useRouter } from "expo-router";
import React from "react";
import { Button, StyleSheet, Text, View } from "react-native";

export default function SettingScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.active}>⚙️ Setting Screen</Text>
      <Button title="Go to Home" onPress={() => router.push("/bai2")} />
      <Button title="Go to Profile" onPress={() => router.push("/bai2/ProfileScreen")} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", gap: 10 },
  active: { fontSize: 20, fontWeight: "bold", color: "blue" },
});