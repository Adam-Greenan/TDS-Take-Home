import * as React from "react";
import { View, StyleSheet, TextInput as RNTextInput } from "react-native";

export interface ITextInputProps {
  testID?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  disabled?: boolean;
}

export const TextInput: React.FunctionComponent<ITextInputProps> = ({
  testID,
  value,
  onChangeText,
  disabled
}) => {
  return (
    <View testID={testID} style={styles.container}>
      <RNTextInput
        value={value}
        onChangeText={onChangeText}
        editable={!disabled}
        style={styles.input}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%"
  },
  input: {
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.15)",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16
  }
});
