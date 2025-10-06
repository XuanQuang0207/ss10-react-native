import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";

type Product = {
  id: string;
  name: string;
  price: number;
  quantity: number;
};

const STORAGE_KEY = "PRODUCTS_v1";

export default function ProductDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    (async () => {
      if (!id) return;
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const list: Product[] = JSON.parse(raw);
      const p = list.find((x) => x.id === id);
      if (p) setProduct(p);
    })();
  }, [id]);

  if (!product) {
    return (
      <View style={styles.center}>
        <Text>Không tìm thấy sản phẩm</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={styles.label}>Mã sản phẩm:</Text>
      <Text style={styles.value}>{product.id}</Text>

      <Text style={styles.label}>Tên sản phẩm:</Text>
      <Text style={[styles.value, { fontSize: 20, fontWeight: "700" }]}>{product.name}</Text>

      <Text style={styles.label}>Giá:</Text>
      <Text style={styles.value}>{product.price.toLocaleString()} VND</Text>

      <Text style={styles.label}>Số lượng:</Text>
      <Text style={styles.value}>{product.quantity}</Text>

      <View style={{ marginTop: 20 }}>
        <Button title="Quay lại" onPress={() => router.back()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  label: { marginTop: 12, color: "#444", fontWeight: "600" },
  value: { marginTop: 4, color: "#000" },
});