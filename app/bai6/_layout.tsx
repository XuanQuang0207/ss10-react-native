import { Tabs } from "expo-router/tabs";
import React from "react";

export default function Layout() {
  return (
    <Tabs>
      <Tabs.Screen name="HomeScreen" options={{ title: "Trang chủ" }} />
      <Tabs.Screen name="product/_layout" options={{ title: "Sản phẩm" }} />
      <Tabs.Screen name="AccountScreen" options={{ title: "Tài khoản" }} />
    </Tabs>
  );
}