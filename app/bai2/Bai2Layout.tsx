import { Stack } from "expo-router";
import React from "react";

export default function Bai2Layout() {
  return (
    <Stack screenOptions={{ headerTitleAlign: "center" }}>
      <Stack.Screen name="index" options={{ title: " Home" }} />
      <Stack.Screen name="settings" options={{ title: " Settings" }} />
      <Stack.Screen name="profile" options={{ title: " Profile" }} />
    </Stack>
  );
}