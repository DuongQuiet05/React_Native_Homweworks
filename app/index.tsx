import { Image } from "expo-image";
import { StyleSheet } from "react-native";

import { HelloWave } from "@/components/hello-wave";
import Hr from "@/components/Hr";
import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import Homework01 from "./Homework01";
import Homework02 from "./Homework02";
import Homework03 from "./Homework03";
import Homework04 from "./Homework04";
import Homework05 from "./Homework05";
import Homework07 from "./Homework07";
import Homework08 from "./Homework08";
import Homework06 from "./Homwork06";

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#A1CEDC", dark: "#1D3D47" }}
      headerImage={
        <Image
          source={require("@/assets/images/partial-react-logo.png")}
          style={styles.reactLogo}
        />
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Welcome!</ThemedText>
        <HelloWave />
      </ThemedView>

      <Homework01></Homework01>
      <Hr></Hr>

      <Homework02></Homework02>
      <Hr></Hr>

      <Homework03></Homework03>
      <Hr></Hr>

      <Homework04></Homework04>
      <Hr></Hr>
      <Homework05></Homework05>
      <Hr></Hr>

      <Homework06></Homework06>
      <Hr></Hr>

      <Homework07></Homework07>
      <Hr></Hr>

      <Homework08></Homework08>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
});
