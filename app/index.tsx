import { Image } from "expo-image";
import { StyleSheet } from "react-native";

import { HelloWave } from "@/components/hello-wave";
import Hr from "@/components/Hr";
import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import Homewok01 from "./Homewok01";
import Homework02 from "./Homework02";
import Homework03 from "./Homework03";
import Homework04 from "./Homework04";
import Homework05 from "./Homework05";
import Homework06 from "./Homework06";
import Homework07 from "./Homework07";
import Homework08 from "./Homework08";
import Practice from "./Practice";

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

      {/* hw01 */}
      <Homewok01></Homewok01>

      <Hr></Hr>

      {/* hw02 */}
      <Homework02></Homework02>
      <Hr></Hr>

      {/* hw03 */}
      <Homework03></Homework03>
      <Hr></Hr>

      {/* hw04 */}
      <Homework04></Homework04>
      <Hr></Hr>

      {/* hw05 */}
      <Homework05></Homework05>
      <Hr></Hr>

      {/* hw06 */}
      <Homework06></Homework06>
      <Hr></Hr>

      {/* hw07 */}
      <Homework07></Homework07>
      <Hr></Hr>

      {/* hw08 */}
      <Homework08></Homework08>
      <Hr></Hr>

      {/* bài thực hành trên lớp */}
      <Practice></Practice>
      <Hr></Hr>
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
