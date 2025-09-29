import Hr from "@/components/Hr";
import React from "react";
import { ScrollView } from "react-native";
import Homework01 from "./Homework01";
import Homework02 from "./Homework02";
import Homework03 from "./Homework03";
import Homework04 from "./Homework04";
import Homework05 from "./Homework05";
import Homework06 from "./Homework06_07";

export default function Index() {
  return (
    <ScrollView>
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
    </ScrollView>
  );
}
