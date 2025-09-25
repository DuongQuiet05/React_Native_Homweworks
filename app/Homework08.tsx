import React from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

export default function Homework08() {
  return (
    <ScrollView style={styles.container}>
      {/* Ảnh bìa */}
      <Image
        source={{ uri: "https://picsum.photos/800/400" }}
        style={styles.banner}
      />

      {/* Tiêu đề */}
      <Text style={styles.title}>
        React Native: Xây dựng ứng dụng di động đa nền tảng
      </Text>

      {/* Tác giả */}
      <View style={styles.authorContainer}>
        <Image
          source={{ uri: "https://i.pravatar.cc/150?u=a042581f4e29026704d" }}
          style={styles.avatar}
        />
        <View style={{ marginLeft: 10 }}>
          <Text style={styles.authorName}>Sơn Nguyễn</Text>
          <Text style={styles.date}>Đăng ngày: 07/09/2025</Text>
        </View>
      </View>

      {/* Nội dung */}
      <Text style={styles.content}>
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Aut saepe
        doloribus accusamus voluptates ducimus placeat temporibus possimus
        officiis voluptate praesentium, magnam reprehenderit qui beatae dolorem
        libero, nesciunt quis distinctio quae? Tempora, consectetur earum optio
        enim id nisi esse numquam ea, porro minus ratione iusto perspiciatis
        commodi quia dolorum nemo reiciendis laborum ex illum reprehenderit,
        aliquid possimus laudantium praesentium necessitatibus? Itaque! Eos
        tenetur sequi aspernatur rem nobis, dolor nisi minus provident dolorem
        assumenda laborum labore facere cum excepturi. Doloribus, quo? Adipisci,
        facilis nihil magnam libero reiciendis cumque hic voluptates itaque
        velit?
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  banner: {
    width: "100%",
    height: 200,
    resizeMode: "cover",
  },
  title: {
    fontWeight: "bold",
    marginHorizontal: 16,
    marginTop: 12,
    fontFamily: "Roboto-Bold",
    fontSize: 22,
    color: "#111",
  },
  authorContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 16,
    marginTop: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  authorName: {
    fontWeight: "600",
    fontFamily: "Roboto-Medium",
    color: "#222",
  },
  date: {
    fontSize: 12,
    color: "#666",
    fontFamily: "Roboto-Regular",
  },
  content: {
    marginHorizontal: 16,
    marginVertical: 16,
    lineHeight: 24,
    fontFamily: "Roboto-Regular",
    fontSize: 16,
    color: "#333",
    textAlign: "justify",
  },
});
