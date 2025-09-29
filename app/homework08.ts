export interface CalculatorState {
  input: string;
  previousValue: number | null;
  currentOperator: string | null;
  isResultDisplayed: boolean;
}

export const calculateResult = (
  previousValue: number | null,
  currentValue: string,
  operator: string | null
): number => {
  const num1 = previousValue;
  const num2 = parseFloat(currentValue);
  let result = 0;

  if (num1 === null) return 0;

  switch (operator) {
    case "+":
      result = num1 + num2;
      break;
    case "-":
      result = num1 - num2;
      break;
    case "*":
      result = num1 * num2;
      break;
    case "/":
      result = num1 / num2;
      break;
    default:
      break;
  }
  return result;
};

export const handleNumberPress = (
  number: number,
  currentState: CalculatorState
): Partial<CalculatorState> => {
  if (currentState.isResultDisplayed) {
    return {
      input: String(number),
      isResultDisplayed: false,
    };
  } else {
    return {
      input:
        currentState.input === "0"
          ? String(number)
          : currentState.input + number,
    };
  }
};

export const handleOperatorPress = (
  operator: string,
  currentState: CalculatorState
): Partial<CalculatorState> => {
  let updates: Partial<CalculatorState> = {
    currentOperator: operator,
    isResultDisplayed: true,
  };

  if (currentState.previousValue === null) {
    updates.previousValue = parseFloat(currentState.input);
  } else if (currentState.currentOperator) {
    const result = calculateResult(
      currentState.previousValue,
      currentState.input,
      currentState.currentOperator
    );
    updates.previousValue = result;
    updates.input = String(result);
  }

  return updates;
};

export const handleEqualPress = (
  currentState: CalculatorState
): Partial<CalculatorState> => {
  if (currentState.previousValue !== null && currentState.currentOperator) {
    const result = calculateResult(
      currentState.previousValue,
      currentState.input,
      currentState.currentOperator
    );
    return {
      input: String(result),
      previousValue: null,
      currentOperator: null,
      isResultDisplayed: true,
    };
  }
  return {};
};

export const handleClearPress = (): CalculatorState => {
  return {
    input: "0",
    previousValue: null,
    currentOperator: null,
    isResultDisplayed: false,
  };
};
