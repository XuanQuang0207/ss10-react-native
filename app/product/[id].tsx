import { useLocalSearchParams } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

export default function ProductDetail() {
  const { id } = useLocalSearchParams(); 

  return (
    <View>
      <Text>Chi tiết sản phẩm</Text>
      <Text>ID: {id}</Text>
    </View>
  );
}