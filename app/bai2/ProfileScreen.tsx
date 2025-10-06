import { useRouter } from "expo-router";
import React from "react";
import { Button, StyleSheet, Text, View } from "react-native";

export default function ProfileScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.active}>👤 Profile Screen</Text>
      <Button title="Go to Home" onPress={() => router.push("/bai2")} />
      <Button title="Go to Settings" onPress={() => router.push("/bai2/SettingScreen")} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", gap: 10 },
  active: { fontSize: 20, fontWeight: "bold", color: "purple" },
});