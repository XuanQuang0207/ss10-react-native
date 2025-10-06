import { Stack } from 'expo-router'
import React from 'react'

export default function _layout() {
  return (
        <Stack screenOptions={{headerShown: true}}>
            {/* Định nghĩa các route kèm theo các component tương ứng */}
            <Stack.Screen name="(tabs)"></Stack.Screen>
            <Stack.Screen name="index" options={{title: "Trang chủ"}}></Stack.Screen>
            <Stack.Screen name="about" options={{title: "Giới thiệu"}}></Stack.Screen>
            <Stack.Screen name="contact" options={{title: "Liên hệ"}}></Stack.Screen>
            <Stack.Screen name="product" options={{title: "Danh sách sản phẩm"}}></Stack.Screen>
        </Stack>
  )
}