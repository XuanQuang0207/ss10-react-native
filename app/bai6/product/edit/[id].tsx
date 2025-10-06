import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    Alert,
    Button,
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

type Product = {
  id: string;
  name: string;
  price: number;
  quantity: number;
};

const STORAGE_KEY = "PRODUCTS_v1";

export default function EditProduct() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [name, setName] = useState("");
  const [priceStr, setPriceStr] = useState("0");
  const [qtyStr, setQtyStr] = useState("0");
  const [allProducts, setAllProducts] = useState<Product[]>([]);

  useEffect(() => {
    (async () => {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      const list: Product[] = raw ? JSON.parse(raw) : [];
      setAllProducts(list);
      if (id) {
        const p = list.find((x) => x.id === id);
        if (p) {
          setProduct(p);
          setName(p.name);
          setPriceStr(p.price.toString());
          setQtyStr(p.quantity.toString());
        }
      }
    })();
  }, [id]);

  const validate = () => {
    if (!name.trim()) {
      Alert.alert("Lỗi", "Tên sản phẩm không được để trống");
      return false;
    }

    const nameLower = name.trim().toLowerCase();
    if (allProducts.some((p) => p.id !== id && p.name.trim().toLowerCase() === nameLower)) {
      Alert.alert("Lỗi", "Tên sản phẩm đã tồn tại");
      return false;
    }

    const price = parseFloat(priceStr);
    const qty = parseInt(qtyStr, 10);

    if (isNaN(price) || price <= 0) {
      Alert.alert("Lỗi", "Giá phải là số lớn hơn 0");
      return false;
    }
    if (isNaN(qty) || qty <= 0) {
      Alert.alert("Lỗi", "Số lượng phải là số nguyên lớn hơn 0");
      return false;
    }
    return true;
  };

  const onSave = async () => {
    if (!validate() || !product) return;

    const newList = allProducts.map((p) =>
      p.id === id
        ? { ...p, name: name.trim(), price: parseFloat(priceStr), quantity: parseInt(qtyStr, 10) }
        : p
    );

    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newList));
    router.back();
  };

  if (!product) {
    return (
      <View style={styles.center}>
        <Text>Không tìm thấy sản phẩm</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView style={{ flex: 1, padding: 16 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <Text style={styles.label}>Tên sản phẩm</Text>
      <TextInput style={styles.input} value={name} onChangeText={setName} />

      <Text style={styles.label}>Giá sản phẩm</Text>
      <TextInput style={styles.input} keyboardType="numeric" value={priceStr} onChangeText={setPriceStr} />

      <Text style={styles.label}>Số lượng</Text>
      <TextInput style={styles.input} keyboardType="numeric" value={qtyStr} onChangeText={setQtyStr} />

      <View style={{ marginTop: 20 }}>
        <Button title="LƯU" onPress={onSave} color="#388e3c" />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  center: { flex:1, justifyContent:"center", alignItems:"center" },
  label: { marginTop: 12, marginBottom:6, fontWeight:"600" },
  input: { borderWidth:1, borderColor:"#ddd", padding:10, borderRadius:6, backgroundColor:"#fff" },
});