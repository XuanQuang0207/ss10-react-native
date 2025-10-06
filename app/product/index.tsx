import { router } from "expo-router";
import React from "react";
import { Button, Text, View } from "react-native";

export default function ProductList() {
  return (
    <View>
      <Text>ProductList</Text>
      <Button
        title="Chi tiết sp"
        onPress={() => router.push("/product/1")}
      />
    </View>
  );
}