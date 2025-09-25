import { COLORS, FONT_SIZE } from "@/theme";
import { ImageStyle } from "expo-image";
import React from "react";
import {
  Image,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from "react-native";

export default function Homework01() {
  return (
    <>
      <View style={styles.wrapContainer}>
        <View style={styles.container}>
          <Image
            source={{ uri: "https://i.pravatar.cc/150" }}
            style={imageStyle}
          ></Image>

          <View>
            <Text style={styles.usernameText}>Lê Minh Anh</Text>
          </View>

          <View>
            <Text style={styles.infoText}>
              Software Engineer | Mobile Developer
            </Text>
          </View>
        </View>
      </View>
    </>
  );
}

const wrapContainer: ViewStyle = {
  backgroundColor: "#ECEEF1",
  padding: 10,
};

const container: ViewStyle = {
  backgroundColor: "white",
  borderRadius: 10,
  height: 200,
  justifyContent: "center",
  alignItems: "center",
};

const usernameText: TextStyle = {
  fontSize: FONT_SIZE.xl,
  fontWeight: "700",
};

const infoText: TextStyle = {
  fontSize: FONT_SIZE.md,
  color: "#8C919B",
  fontStyle: "italic",
  fontWeight: "600",
};

const imageStyle: ImageStyle = {
  width: 100,
  height: 100,
  borderRadius: 50,
  borderWidth: 2,
  borderColor: COLORS.primary,
};

const styles = StyleSheet.create({
  wrapContainer,
  container,
  usernameText,
  infoText,
  imageStyle,
});
