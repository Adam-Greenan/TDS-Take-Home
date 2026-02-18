import * as React from "react";
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  FlatList,
  StyleSheet
} from "react-native";
import { CurrencyOption } from "../../types";

export interface ICurrencyPickerProps {
  testID?: string;
  visible: boolean;
  onClose: () => void;
  onSelectCurrency: (currency: string) => void;
  items: CurrencyOption[];
  title: string;
}
export const CurrencyPicker: React.FunctionComponent<ICurrencyPickerProps> = ({
  testID,
  visible,
  onClose,
  onSelectCurrency,
  items,
  title
}) => {
  return (
    <Modal
      testID={testID}
      visible={visible}
      onRequestClose={onClose}
      animationType="slide"
    >
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>{title}</Text>
          <TouchableOpacity onPress={onClose}>
            <Text style={styles.close}>Close</Text>
          </TouchableOpacity>
        </View>
        <View>
          <FlatList
            data={items}
            keyExtractor={(item) => item.short_code}
            renderItem={({ item }) => (
              <TouchableOpacity
                onPress={() => onSelectCurrency(item.short_code)}
                style={styles.row}
              >
                <Text style={styles.code}>{item.short_code}</Text>
                <Text style={styles.name} numberOfLines={1}>
                  {item.name}
                </Text>
                <Text style={styles.symbol}>{item.symbol}</Text>
              </TouchableOpacity>
            )}
          />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 16 },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "lightgray"
  },
  title: {
    fontSize: 18,
    fontWeight: "700"
  },
  close: {
    fontSize: 14,
    opacity: 0.7
  },
  row: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: "lightgray"
  },
  code: {
    width: 54,
    fontWeight: "700"
  },
  name: {
    flex: 1,
    opacity: 0.9
  },
  symbol: {
    width: 30,
    textAlign: "right",
    opacity: 0.7
  }
});
