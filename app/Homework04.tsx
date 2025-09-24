import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function Homework04() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Điều khoản sử dụng</Text>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollViewContent}
        showsVerticalScrollIndicator={true}
      >
        <Text style={styles.content}>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fugiat
          doloribus, dolor distinctio laborum optio quos nobis sed sapiente rem
          incidunt vitae quaerat illum nam, aliquam, odit debitis quo.
          Obcaecati, quibusdam. Soluta voluptates culpa minus illo at eaque,
          esse doloremque debitis sint dolor nulla quo, possimus, sed quod
          commodi. Ipsam repellat soluta eos dolorum quisquam aut libero facilis
          temporibus culpa deserunt? Quo ipsa vitae consequatur id neque
          veritatis recusandae, ex, corporis labore delectus repellat similique
          rem maiores sit dolor error sapiente earum consequuntur tempora
          temporibus unde adipisci ab placeat. Temporibus, fuga. Perspiciatis
          esse cupiditate illum fuga reprehenderit facere, exercitationem quam,
          culpa, minus molestias eveniet excepturi laboriosam aut distinctio
          quia? Cupiditate earum accusantium, expedita ipsum quibusdam veniam.
          Dolorem architecto ab tempore expedita! Tempore ipsum illo suscipit
          deleniti accusamus dolorem eveniet magni pariatur! Recusandae,
          sapiente sint nam culpa illum veniam officia obcaecati deleniti
          quaerat minima aliquam libero. Similique expedita aliquam dolorem
          repellendus corporis?
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333333",
    textAlign: "center",
    marginBottom: 20,
  },
  scrollView: {
    flex: 1,
    backgroundColor: "#ffffff",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    height: 400,
  },
  scrollViewContent: {
    padding: 20,
  },
  content: {
    fontSize: 16,
    lineHeight: 24,
    color: "#444444",
    textAlign: "justify",
  },
});
