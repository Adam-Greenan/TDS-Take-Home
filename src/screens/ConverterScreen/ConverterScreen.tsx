import * as React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useState } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Convert } from "../../api/Convert/Convert";
import Constants from "expo-constants";
import { CurrencyField } from "../../components/CurrencyField";
import { GetCurrencies } from "../../api/GetCurrencies/GetCurrencies";
import { useCurrencies } from "../../contexts/Currency";

export interface IConverterScreenProps {}

export const ConverterScreen: React.FunctionComponent<IConverterScreenProps> = (
  props
) => {
  const insets = useSafeAreaInsets();
  React.useEffect(() => {
    const fetchData = async () => {
      const response = await Convert({
        from: "USD",
        to: "EUR",
        amount: 100
      });
      console.log(
        response.data?.from,
        response.data?.to,
        response.data?.amount,
        response.data?.value
      );
    };
    if (false) {
      fetchData();
    }
  }, []);
  React.useEffect(() => {
    const fetchData = async () => {
      const response = await GetCurrencies({});
      console.log(
        response.data
      );
    };
    fetchData();
  }, []);

  const [currencyState, currencyDispatch] = useCurrencies();

  console.log("currencyState ej", currencyState);

  return (
    <>
      <View
        style={[
          styles.container,
          { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 16 }
        ]}
      >
        <Text>Converter screen</Text>
        <CurrencyField label="From" placeholder="USD" onPress={() => {}} />
        <CurrencyField
          label="To"
          placeholder="EUR"
          onPress={() => {}}
          disabled
        />
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1
  }
});
