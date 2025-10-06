import { router } from "expo-router";
import React from "react";
import { Button, Text, View } from "react-native";

export default function DetailsScreen() {
  return (
    <View
      style={{
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Text style={{ fontSize: 20, marginBottom: 20 }}>Details Screen</Text>

      <Button title="Go back" onPress={() => router.back()} />
    </View>
  );
}