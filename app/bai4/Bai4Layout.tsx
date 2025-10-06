import { Stack } from "expo-router";
import React from "react";

export default function Bai4Layout() {
  return (
    <Stack screenOptions={{ headerTitleAlign: "center" }}>
      <Stack.Screen name="HomeScreen" options={{ title: "Home" }} />
      <Stack.Screen name="DetailsScreen" options={{ title: "Product Details" }} />
    </Stack>
  );
}