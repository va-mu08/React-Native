import React from 'react';
import { View, StyleSheet } from 'react-native';
import AppBar from './AppBar';
import RepositoryList from './RepositoryList';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

const Main = () => (
  <View style={styles.container}>
    <AppBar />
    <RepositoryList />
  </View>
);

export default Main;
