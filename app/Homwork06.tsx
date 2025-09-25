import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

const products = [
  { id: "1", name: "Sản phẩm 1" },
  { id: "2", name: "Sản phẩm 2" },
  { id: "3", name: "Sản phẩm 3" },
  { id: "4", name: "Sản phẩm 4" },
  { id: "5", name: "Sản phẩm 5" },
  { id: "6", name: "Sản phẩm 6" },
  { id: "7", name: "Sản phẩm 7" },
  { id: "8", name: "Sản phẩm 8" },
];

export default function Homework06() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.grid}>
        {products.map((item) => (
          <View key={item.id} style={styles.item}>
            <Text style={styles.itemText}>{item.name}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
    backgroundColor: "#f9f9f9",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  item: {
    width: "45%",
    aspectRatio: 1,
    backgroundColor: "#4f46e5",
    margin: 8,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  itemText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
});
