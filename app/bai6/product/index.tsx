import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import {
    Alert,
    FlatList,
    RefreshControl,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

type Product = {
  id: string;
  name: string;
  price: number;
  quantity: number;
};

const STORAGE_KEY = "PRODUCTS_v1";

export default function ProductList() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const load = async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (raw) setProducts(JSON.parse(raw));
      else setProducts([]);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const saveAndReload = async (newList: Product[]) => {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newList));
    setProducts(newList);
  };

  const confirmDelete = (id: string) => {
    Alert.alert(
      "Xác nhận",
      "Bạn có chắc chắn muốn xóa sản phẩm này không?",
      [
        { text: "HỦY", style: "cancel" },
        {
          text: "XÁC NHẬN",
          style: "destructive",
          onPress: async () => {
            const newList = products.filter((p) => p.id !== id);
            await saveAndReload(newList);
          },
        },
      ],
      { cancelable: true }
    );
  };

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  }, []);

  const renderItem = ({ item }: { item: Product }) => (
    <View style={styles.card}>
      <TouchableOpacity
        style={{ flex: 1 }}
        onPress={() => router.push(`/product/${item.id}`)}
      >
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.sub}>
          Giá: {item.price.toLocaleString()} VND - SL: {item.quantity}
        </Text>
      </TouchableOpacity>

      <View style={styles.actions}>
        <TouchableOpacity
          onPress={() => router.push(`/product/edit/${item.id}`)}
          style={styles.iconBtn}
        >
          <Ionicons name="create-outline" size={22} color="#6a1b9a" />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => confirmDelete(item.id)}
          style={styles.iconBtn}
        >
          <Ionicons name="trash-outline" size={22} color="#e53935" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={{ flex: 1 }}>
      {products.length === 0 ? (
        <View style={styles.empty}>
          <Text>Chưa có sản phẩm nào.</Text>
        </View>
      ) : (
        <FlatList
          data={products}
          keyExtractor={(i) => i.id}
          renderItem={renderItem}
          contentContainerStyle={{ padding: 12 }}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      )}

      <TouchableOpacity
        style={styles.fab}
        onPress={() => router.push("/product/add")}
      >
        <Ionicons name="add" size={28} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  empty: { flex: 1, justifyContent: "center", alignItems: "center" },
  fab: {
    position: "absolute",
    right: 18,
    bottom: 22,
    backgroundColor: "#2e7d32",
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    elevation: 4,
  },
  card: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    elevation: 2,
  },
  name: { fontSize: 16, fontWeight: "700" },
  sub: { marginTop: 4, color: "#555" },
  actions: { flexDirection: "row", marginLeft: 8 },
  iconBtn: { marginLeft: 12, padding: 6 },
});