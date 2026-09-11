import React from 'react';
import { FlatList, View, StyleSheet } from 'react-native';
import RepositoryItem from './RepositoryItem';

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#e1e4e8',
    flex: 1,
  },
});

const repositories = [
  {
    id: '1',
    fullName: 'jaredpalmer/formik',
    description: 'Build forms in React, without the tears',
    language: 'TypeScript',
    forksCount: 1589,
    stargazersCount: 21553,
    ratingAverage: 88,
    reviewCount: 4,
    ownerAvatarUrl: 'https://avatars.githubusercontent.com/u/4060187?v=4',
  },
  {
    id: '2',
    fullName: 'rails/rails',
    description: 'Ruby on Rails',
    language: 'Ruby',
    forksCount: 18300,
    stargazersCount: 45400,
    ratingAverage: 100,
    reviewCount: 2,
    ownerAvatarUrl: 'https://avatars.githubusercontent.com/u/4223?v=4',
  },
  {
    id: '3',
    fullName: 'django/django',
    description: 'The Web framework for perfectionists with deadlines.',
    language: 'Python',
    forksCount: 21000,
    stargazersCount: 48500,
    ratingAverage: 73,
    reviewCount: 5,
    ownerAvatarUrl: 'https://avatars.githubusercontent.com/u/27804?v=4',
  },
];

const RepositoryList = () => (
  <View style={styles.container}>
    <FlatList
      data={repositories}
      renderItem={({ item }) => <RepositoryItem item={item} />}
      keyExtractor={(item) => item.id}
    />
  </View>
);

export default RepositoryList;
