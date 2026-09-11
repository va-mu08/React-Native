import React from 'react';
import { View, Text, StyleSheet, TouchableWithoutFeedback } from 'react-native';
import Constants from 'expo-constants';

const styles = StyleSheet.create({
  container: {
    paddingTop: Constants.statusBarHeight,
    backgroundColor: '#24292e',
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  tab: {
    color: 'white',
    fontWeight: 'bold',
    padding: 15,
  },
});

const AppBar = () => {
  return (
    <View style={styles.container}>
      <TouchableWithoutFeedback>
        <Text style={styles.tab}>Repositorios</Text>
      </TouchableWithoutFeedback>
    </View>
  );
};

export default AppBar;
