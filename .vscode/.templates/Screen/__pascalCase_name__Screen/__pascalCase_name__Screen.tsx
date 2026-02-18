import * as React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useState } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";


export interface I{{pascalCase name}}ScreenProps {}

export const {{pascalCase name}}Screen: React.FunctionComponent<I{{pascalCase name}}ScreenProps> = {
  props => {
    const insets = useSafeAreaInsets();

    return (
      <>    
          <View style={styles.container}>
            <Text>{{pascalCase name}} Screen</Text>
          </View>
      </>
    );
  }
};

const styles = StyleSheet.create({
  container: {
    flex: 1
  }
});
