import React from "react";
import { Button, StyleSheet, Text, View } from "react-native";

export interface TaskType {
  id: number;
  name: string;
}

interface Props {
  key: number;
  task: TaskType;
  onDelete: (id: number) => void;
}

export default function Task({ key, task, onDelete }: Props) {
  return (
    <View style={styles.taskItem}>
      <Text>{task.name}</Text>
      <View>
        <Button title="Xóa" color={"red"} onPress={() => onDelete(task.id)} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  taskItem: {
    borderWidth: 1,
    borderBlockColor: "#dadada",
    padding: 12,
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
});
