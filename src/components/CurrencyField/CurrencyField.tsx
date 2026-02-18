import * as React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity
} from "react-native";

export interface ICurrencyFieldProps {
  testID?: string;
  label: string;
  value?: string;
  placeholder?: string;
  onPress: () => void;
  disabled?: boolean;
}
export const CurrencyField: React.FunctionComponent<ICurrencyFieldProps> = ({
  testID,
  label,
  value,
  placeholder,
  onPress,
  disabled
}) => {
  return (
    <View testID={testID} style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled}
        style={[
          styles.touchable,
          disabled && styles.disabled,
        ]}
      >
        <Text style={styles.value}>{value || placeholder}</Text>
        <Text style={styles.arrow}>›</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "50%"
  },
  label: {
    fontSize: 12,
    fontWeight: "600",
    opacity: 0.7,
    marginBottom: 6
  },
  touchable: {
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.15)",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  disabled: {
    opacity: 0.5
  },
  value: {
    fontSize: 16,
    fontWeight: "600"
  },
  placeholder: {
    fontWeight: "500",
    opacity: 0.5
  },
  arrow: {
    fontSize: 18,
    opacity: 0.5
  }
});
