import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import {
  CalculatorState,
  handleClearPress as handleClearPressLogic,
  handleEqualPress as handleEqualPressLogic,
  handleNumberPress as handleNumberPressLogic,
  handleOperatorPress as handleOperatorPressLogic,
} from "./homework08";

export default function Homework08() {
  const [state, setState] = useState<CalculatorState>({
    input: "0",
    previousValue: null,
    currentOperator: null,
    isResultDisplayed: false,
  });

  const handleNumberPress = (number: number) => {
    const updates = handleNumberPressLogic(number, state);
    setState((prev) => ({ ...prev, ...updates }));
  };

  const handleOperatorPress = (operator: string) => {
    const updates = handleOperatorPressLogic(operator, state);
    setState((prev) => ({ ...prev, ...updates }));
  };

  const handleEqualPress = () => {
    const updates = handleEqualPressLogic(state);
    setState((prev) => ({ ...prev, ...updates }));
  };

  const handleClearPress = () => {
    const newState = handleClearPressLogic();
    setState(newState);
  };

  const renderButton = (
    label: string,
    onPress: () => void,
    isOperator = false
  ) => (
    <TouchableOpacity
      style={[styles.button, isOperator && styles.operatorButton]}
      onPress={onPress}
    >
      <Text style={[styles.buttonText, isOperator && styles.operatorText]}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.displayContainer}>
        <Text style={styles.displayText}>{state.input}</Text>
      </View>
      <View style={styles.buttonsContainer}>
        <View style={styles.row}>
          {renderButton("C", handleClearPress)}
          {renderButton("/", () => handleOperatorPress("/"), true)}
        </View>
        <View style={styles.row}>
          {renderButton("7", () => handleNumberPress(7))}
          {renderButton("8", () => handleNumberPress(8))}
          {renderButton("9", () => handleNumberPress(9))}
          {renderButton("*", () => handleOperatorPress("*"), true)}
        </View>
        <View style={styles.row}>
          {renderButton("4", () => handleNumberPress(4))}
          {renderButton("5", () => handleNumberPress(5))}
          {renderButton("6", () => handleNumberPress(6))}
          {renderButton("-", () => handleOperatorPress("-"), true)}
        </View>
        <View style={styles.row}>
          {renderButton("1", () => handleNumberPress(1))}
          {renderButton("2", () => handleNumberPress(2))}
          {renderButton("3", () => handleNumberPress(3))}
          {renderButton("+", () => handleOperatorPress("+"), true)}
        </View>
        <View style={styles.row}>
          {renderButton("0", () => handleNumberPress(0))}
          {renderButton("=", handleEqualPress, true)}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    justifyContent: "flex-end",
  },
  displayContainer: {
    padding: 20,
    backgroundColor: "#333",
    alignItems: "flex-end",
  },
  displayText: {
    fontSize: 60,
    color: "#fff",
    fontFamily: "monospace",
  },
  buttonsContainer: {
    padding: 10,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 10,
  },
  button: {
    flex: 1,
    backgroundColor: "#e0e0e0",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
    paddingVertical: 20,
    marginHorizontal: 5,
  },
  buttonText: {
    fontSize: 30,
    color: "#333",
  },
  operatorButton: {
    backgroundColor: "#ff9500",
  },
  operatorText: {
    color: "#fff",
  },
});
