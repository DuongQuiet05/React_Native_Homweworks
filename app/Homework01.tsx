import BusinessCard from "@/components/BusinessCard";
import React from "react";
import { Text, View } from "react-native";

export default function Homework01() {
  return (
    <View>
      <Text>Homework01</Text>
      <BusinessCard
        name="Duong"
        job="Developer"
        email="duong@gmail.com"
        image="https://gratisography.com/wp-content/uploads/2024/11/gratisography-augmented-reality-800x525.jpg"
      />
    </View>
  );
}
