import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const App = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>¡Hola Mundo UTVT!</Text>
      <Text style={styles.subtext}>Versión 1.0.0</Text>
      <Text style={styles.info}>Sistema de updates funcionando ✓</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtext: {
    color: '#CCCCCC',
    fontSize: 16,
    marginBottom: 20,
  },
  info: {
    color: '#4CAF50',
    fontSize: 14,
  }
});

export default App;