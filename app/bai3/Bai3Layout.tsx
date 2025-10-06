import { Drawer } from "expo-router/drawer";
import React from "react";

export default function Bai3Layout() {
  return (
    <Drawer>
      <Drawer.Screen
        name="HomeScreen"
        options={{
          title: "Home",
          headerTitleAlign: "center",
        }}
      />
      <Drawer.Screen
        name="NotificationsScreen"
        options={{
          title: "Notifications",
          headerTitleAlign: "center",
        }}
      />
    </Drawer>
  );
}