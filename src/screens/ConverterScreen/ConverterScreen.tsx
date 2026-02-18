import * as React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useState } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Convert } from "../../api/Convert/Convert";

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
      console.log(response);
    };
    fetchData();
  }, [])
  return (
    <>
      <View style={styles.container}>
        <Text>Converter Screen</Text>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1
  }
});
