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
    flex: 1
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 6
  },
  touchable: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 4,
    paddingHorizontal: 12,
    paddingVertical: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#f7f7f7"
  },
  disabled: {
    opacity: 0.5
  },
  value: {
    fontSize: 16,
    color: "#333"
  },
  arrow: {
    fontSize: 18,
    opacity: 0.5
  }
});
