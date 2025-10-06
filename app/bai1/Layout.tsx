import { Stack } from "expo-router";
import React from "react";

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen
        name="HomeScreen"
        options={{ title: "Home Screen" }}
      />
      <Stack.Screen
        name="DetailsScreen"
        options={{ title: "Details Screen" }}
      />
    </Stack>
  );
}