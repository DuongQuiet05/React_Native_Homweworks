import React from "react";
import { Dimensions, Image, StyleSheet, Text, View } from "react-native";

export default function Homewok01() {
  const screenWidth = Dimensions.get("window").width;
  return (
    <View style={styles.container}>
      <View style={[styles.card, { width: screenWidth * 0.85 }]}>
        {/* Ảnh đại diện */}
        <Image
          source={{
            uri: "https://images2.thanhnien.vn/528068263637045248/2024/1/25/e093e9cfc9027d6a142358d24d2ee350-65a11ac2af785880-17061562929701875684912.jpg",
          }}
          style={styles.profileImage}
        />

        {/* Tên */}
        <Text style={styles.name}>Nguyễn Văn A</Text>

        {/* Mô tả  1234*/}
        {/* Mô tả  1235*/}
        <Text style={styles.description}>
          React Native Developer | UI/UX Enthusiast
        </Text>
      </View>
      <View></View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0f0f0",
    padding: 20,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 30,
    alignItems: "center",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.25)",
    elevation: 8,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 20,
    borderWidth: 3,
    borderColor: "#e0e0e0",
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333333",
    marginBottom: 10,
    textAlign: "center",
  },
  description: {
    fontSize: 16,
    color: "#666666",
    textAlign: "center",
    lineHeight: 22,
  },
});
