import Task, { TaskType } from "@/components/Task";
import React, { useState } from "react";
import { Alert, Button, StyleSheet, TextInput, View } from "react-native";

export default function Homework06() {
  const [tasks, setTasks] = useState<TaskType[]>([
    {
      id: 1,
      name: "nau com",
    },
    {
      id: 2,
      name: "rua bat",
    },
  ]);

  const [inputValue, setInputValue] = useState<string>("");

  const handleSubmit = () => {
    const newTask: TaskType = {
      id: Math.ceil(Math.random() * 99999),
      name: inputValue,
    };

    setTasks([...tasks, newTask]);
    setInputValue("");
    Alert.alert("Thành công", "Thêm công việc thành công");
  };

  const handleDelete = (id: number) => {
    const newTasks = tasks.filter((task) => task.id !== id);
    setTasks(newTasks);

    Alert.alert("Thành công", "Xóa công việc thành công!");
  };

  return (
    <View>
      <View style={styles.formContainer}>
        <TextInput
          onChangeText={(value) => setInputValue(value)}
          value={inputValue}
          style={styles.textInput}
          placeholder="Nhập công việc mới..."
        />
        <Button onPress={handleSubmit} title="Thêm" />
      </View>

      <View style={styles.taskList}>
        {tasks.map((task) => (
          <Task key={task.id} task={task} onDelete={handleDelete} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  formContainer: {
    flexDirection: "row",
    margin: 20,
    gap: 10,
  },
  textInput: {
    borderWidth: 1,
    borderColor: "#dadada",
    flex: 1,
  },
  taskList: {
    marginHorizontal: 20,
    gap: 16,
  },
  taskItem: {
    borderWidth: 1,
    borderBlockColor: "#dadada",
    padding: 12,
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  taskName: {},
  Button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
});
