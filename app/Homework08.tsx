import React from "react";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";

interface CustomButtonProps {
  title: string;
  variant?: "primary" | "secondary" | "danger";
  disabled?: boolean;
  onPress?: () => void;
}

const CustomButton: React.FC<CustomButtonProps> = ({
  title,
  variant = "primary",
  disabled = false,
  onPress,
}) => {
  const getButtonStyle = () => {
    if (disabled) return [styles.button, styles.disabledButton];
    switch (variant) {
      case "secondary":
        return [styles.button, styles.secondaryButton];
      case "danger":
        return [styles.button, styles.dangerButton];
      default:
        return [styles.button, styles.primaryButton];
    }
  };

  const getTextStyle = () => {
    if (disabled) return [styles.buttonText, styles.disabledButtonText];
    switch (variant) {
      case "secondary":
        return [styles.buttonText, styles.secondaryButtonText];
      default:
        return [styles.buttonText, styles.primaryButtonText];
    }
  };

  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        ...getButtonStyle(),
        pressed && !disabled && styles.pressedButton,
      ]}
    >
      <Text style={getTextStyle()}>{title}</Text>
    </Pressable>
  );
};

export default function Homework08() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bộ sưu tập nút</Text>

      <View style={styles.buttonsContainer}>
        <CustomButton
          title="Button Primary"
          variant="primary"
          onPress={() => {}}
        />
        <CustomButton
          title="Button Secondary"
          variant="secondary"
          onPress={() => {}}
        />
        <CustomButton
          title="Button Danger"
          variant="danger"
          onPress={() => {}}
        />
        <CustomButton title="Button Disabled" variant="primary" disabled />
      </View>
    </View>
  );
}

const iosShadow = Platform.select({
  ios: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  android: {},
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    padding: 20,
    paddingTop: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333333",
    textAlign: "center",
    marginBottom: 16,
  },
  buttonsContainer: {},
  button: {
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 50,
    marginBottom: 15,
  },

  primaryButton: {
    backgroundColor: "#007AFF",
    ...(iosShadow as object),
    elevation: 6,
  },
  primaryButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },

  secondaryButton: {
    backgroundColor: "transparent",
    borderWidth: 2,
    borderColor: "#007AFF",
  },
  secondaryButtonText: {
    color: "#007AFF",
    fontSize: 16,
    fontWeight: "600",
  },

  dangerButton: {
    backgroundColor: "#FF3B30",
    ...(iosShadow as object),
    elevation: 6,
  },

  disabledButton: {
    backgroundColor: "#CCCCCC",
    elevation: 0,
  },
  disabledButtonText: {
    color: "#999999",
    fontSize: 16,
    fontWeight: "600",
  },

  buttonText: {
    fontSize: 16,
    fontWeight: "600",
  },

  pressedButton: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
});
