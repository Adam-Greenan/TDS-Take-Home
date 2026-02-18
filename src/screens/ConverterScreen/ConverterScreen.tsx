import * as React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useState } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Convert } from "../../api/Convert/Convert";
import Constants from "expo-constants";
import { CurrencyField } from "../../components/CurrencyField";
import { GetCurrencies } from "../../api/GetCurrencies/GetCurrencies";
import { useCurrencies } from "../../contexts/Currency";
import { useConverter } from "../../hooks/useConverterModel";
import { TextInput } from "../../components/TextInput";
import { CurrencyPicker } from "../../components/CurrencyPicker";

export interface IConverterScreenProps {}

export const ConverterScreen: React.FunctionComponent<IConverterScreenProps> = (
  props
) => {
  const insets = useSafeAreaInsets();
  const [currencyState] = useCurrencies();
  const {
    pair,
    amount,
    loading,
    error,
    result,
    swapCurrencies,
    setAmount,
    setPair
  } = useConverter();

  const [currencyPicker, setCurrencyPicker] = useState<"from" | "to" | null>(
    null
  );

  // Traditionally i would have made this a command, to keep this screen dumb for easier testing,
  // but for the sake of time and simplicity i will just write it here
  const onSelectCurrency = (currency: string) => {
    if (currencyPicker === "from") {
      setPair({ from: currency, to: pair.to });
    } else if (currencyPicker === "to") {
      setPair({ from: pair.from, to: currency });
    }
    setCurrencyPicker(null);
  };

  return (
    <>
      <View
        style={[
          styles.container,
          { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 16 }
        ]}
      >
        <Text style={styles.title}>Converter screen</Text>

        <View style={styles.card}>
          <CurrencyField
            label="From"
            placeholder="USD"
            value={pair.from}
            onPress={() => setCurrencyPicker("from")}
          />
          <TextInput value={amount} onChangeText={setAmount} />
        </View>

        <TouchableOpacity
          onPress={swapCurrencies}
          disabled={loading}
          style={{ opacity: loading ? 0.5 : 1, alignSelf: "center" }}
        >
          <Text style={{ fontSize: 24 }}>⇅</Text>
        </TouchableOpacity>

        <View style={styles.card}>
          <CurrencyField
            label="To"
            placeholder="EUR"
            value={pair.to}
            onPress={() => setCurrencyPicker("to")}
          />
          <TextInput value={result} disabled />
        </View>

        {error && (
          <View
            style={[
              styles.card,
              { alignItems: "center", backgroundColor: "white" }
            ]}
          >
            <Text style={{ color: "lightcoral", fontWeight: "600" }}>
              {error}
            </Text>
          </View>
        )}

        <CurrencyPicker
          visible={currencyPicker !== null}
          title={
            currencyPicker === "from"
              ? "Select From Currency"
              : "Select To Currency"
          }
          items={currencyState.currencies}
          onClose={() => setCurrencyPicker(null)}
          onSelectCurrency={onSelectCurrency}
        />
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    paddingHorizontal: 16,
    gap: 12
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 4
  },
  card: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "lightgray",
    gap: 8
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: "600",
    opacity: 0.6,
    marginBottom: 8
  }
});
