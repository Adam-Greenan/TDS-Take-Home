import { StyleSheet, View } from "react-native";
import { ConverterScreen } from "./src/screens/ConverterScreen";
import { useAppLifecycle } from "./src/hooks/useAppLifecycle";

export default function Main() {
  useAppLifecycle();

  return (
    <View style={styles.container}>
      <ConverterScreen />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center"
  }
});
