import { StyleSheet, Text, View } from "react-native";
import { ConverterScreen } from "./src/screens/ConverterScreen";
import { useAppLifecycle } from "./src/hooks/useAppLifecycle";

export default function Main() {
  useAppLifecycle();

  return (
    // React native navigation would usually be used here to mangage many screens,
    // but for this demo we just render the screen directly
    // If this was part of a larger app, not just a slice, we would have stack navigator, 
    // bottom tab nav and a service layer to manage the navigation system
    <View style={styles.container}>
      {/* <Text>Main component</Text> */}
      <ConverterScreen />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f7f7f7",
    alignItems: "center",
    justifyContent: "center",
  }
});
