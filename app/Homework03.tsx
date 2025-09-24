import { StyleSheet, Text, TextInput, View } from "react-native";

export default function Homework03() {
  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Họ và tên:</Text>
        <TextInput
          style={styles.textInput}
          placeholder="Nhập tên của bạn..."
          placeholderTextColor="#999999"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    padding: 20,
    justifyContent: "center",
  },
  inputContainer: {
    backgroundColor: "#ffffff",
    padding: 30,
    borderRadius: 15,
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
    elevation: 3,
  },
  label: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333333",
    marginBottom: 10,
  },
  textInput: {
    borderWidth: 2,
    borderColor: "#e0e0e0",
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    backgroundColor: "#ffffff",
    color: "#333333",
  },
});
