import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { ConverterScreen } from "./src/screens/ConverterScreen";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { CurrencyProvider } from "./src/contexts/Currency";
import { useAppLifecycle } from "./src/hooks/useAppLifecycle";
import Main from "./Main";

export default function App() {  
  return (
    <SafeAreaProvider>
      <CurrencyProvider>
        <Main />
      </CurrencyProvider>
    </SafeAreaProvider>
  );
}
