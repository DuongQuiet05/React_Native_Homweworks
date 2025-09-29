import { StyleSheet, View } from "react-native";

export const Light = ({
  color,
  isActive,
}: {
  color: string;
  isActive: boolean;
}) => {
  return (
    <View
      style={[
        styles.light,
        { backgroundColor: color },
        isActive ? styles.lightActive : styles.lightInactive,
      ]}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  trafficLightContainer: {
    backgroundColor: "#333",
    padding: 10,
    borderRadius: 20,
    marginBottom: 20,
  },
  light: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 10,
  },
  lightActive: {
    opacity: 1,
  },
  lightInactive: {
    opacity: 0.2,
  },
  button: {
    backgroundColor: "#007bff",
    padding: 15,
    borderRadius: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
