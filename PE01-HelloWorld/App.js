import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.screen}>
      <Text style={styles.line}>Vishal Krishna Kumar</Text>
      <Text style={styles.line}>M.S. in Computer Science (Data Science)</Text>
      <Text style={styles.line}>City University of Seattle</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'yellow',
    paddingHorizontal: 24,
  },
  line: {
    color: 'black',
    fontSize: 22,
    marginVertical: 4,
    textAlign: 'center',
  },
});
