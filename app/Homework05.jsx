import { Platform, StyleSheet, Text, View } from "react-native";

export default function Homework05() {
  return (
    <>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Trang chủ</Text>
        </View>
        <View style={styles.content}>
          <Text>Nội dung của ứng dụng ở đây...</Text>
          <Text>Header ở trên sẽ tự động thay đổi theo nền tảng.</Text>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#f5f5f5",
    height: 600,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  header: {
    height: 56,
    justifyContent: "center",
    paddingHorizontal: 16,
    ...Platform.select({
      ios: {
        backgroundColor: "#fff",
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: "#ccc",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 1,
      },
      android: {
        backgroundColor: "#2196F3",
        elevation: 4,
      },
    }),
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    ...Platform.select({
      ios: {
        textAlign: "center",
        color: "#000",
      },
      android: {
        textAlign: "left",
        color: "#fff",
      },
    }),
  },
});
