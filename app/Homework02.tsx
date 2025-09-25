import Hr from "@/components/Hr";
import { FONT_SIZE } from "@/theme";
import React from "react";
import { StyleSheet, Text, TextStyle, View, ViewStyle } from "react-native";

export default function Homework02() {
  return (
    <>
      <View style={styles.container}>
        {viewBox(1)}
        <Hr></Hr>

        {viewBox(2)}
        <Hr></Hr>

        {viewBox(3)}
        <Hr></Hr>
      </View>
    </>
  );
}

const viewBox = (round: number) => {
  let mode =
    round === 1
      ? "dọc"
      : round === 2
      ? "ngang"
      : round === 3
      ? "lưới"
      : "không hợp lệ";

  const currentStyle =
    round === 1
      ? styles.viewBoxCol
      : round === 2
      ? styles.viewBoxRow
      : round === 3
      ? styles.viewBoxWrap
      : styles.viewBoxCol;

  return (
    <>
      <View>
        <Text style={styles.textViewBox}>
          Lần {round}: Sắp xếp {mode}
        </Text>
        <View style={currentStyle}>
          {box(1)}
          {box(2)}
          {box(3)}
          {box(4)}
          {box(5)}
        </View>
      </View>
    </>
  );
};

const box = (id: number) => {
  const curStyle =
    id === 1
      ? styles.boxRed
      : id === 2
      ? styles.boxOrange
      : id === 3
      ? styles.boxGreen
      : id === 4
      ? styles.boxBlue
      : id === 5
      ? styles.boxPurple
      : styles.boxRed;

  return (
    <>
      <View style={curStyle}></View>
    </>
  );
};

// css -------------------------------------------

const container: ViewStyle = {
  backgroundColor: "#F5F5F5",
};

const viewBoxCol: ViewStyle = {
  display: "flex",
  flexDirection: "column",
  gap: 10,
  justifyContent: "center",
  alignItems: "center",
};

const viewBoxRow: ViewStyle = {
  display: "flex",
  flexDirection: "row",
  gap: 10,
  justifyContent: "center",
  alignItems: "center",
  overflow: "hidden",
};
const viewBoxWrap: ViewStyle = {
  flexDirection: "row",
  flexWrap: "wrap",
  justifyContent: "space-between",
  paddingHorizontal: 10,
};

const textViewBox: TextStyle = {
  fontSize: FONT_SIZE.md,
  fontWeight: "600",
  textAlign: "center",
};

const boxStyle: ViewStyle = {
  borderRadius: 8,
};

const boxRed: ViewStyle = {
  ...boxStyle,
  backgroundColor: "#EF4444",
  width: 100,
  height: 40,
};
const boxOrange: ViewStyle = {
  ...boxStyle,
  backgroundColor: "#F97316",
  width: 80,
  height: 50,
};
const boxGreen: ViewStyle = {
  ...boxStyle,
  backgroundColor: "#22C55E",
  width: 120,
  height: 60,
};
const boxBlue: ViewStyle = {
  ...boxStyle,
  backgroundColor: "#3B82F6",
  width: 90,
  height: 30,
};
const boxPurple: ViewStyle = {
  ...boxStyle,
  backgroundColor: "#8B5CF6",
  width: 110,
  height: 55,
};

const styles = StyleSheet.create({
  container,
  boxGreen,
  boxBlue,
  boxOrange,
  boxRed,
  boxPurple,
  viewBoxCol,
  viewBoxRow,
  viewBoxWrap,
  textViewBox,
});
