import { Stack } from "expo-router";
import React from "react";

export default function ProductLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Danh sách Sản phẩm" }} />
      <Stack.Screen name="add" options={{ title: "Thêm mới Sản phẩm" }} />
      <Stack.Screen name="edit/[id]" options={{ title: "Chỉnh sửa Sản phẩm" }} />
      <Stack.Screen name="[id]" options={{ title: "Chi tiết Sản phẩm" }} />
    </Stack>
  );
}