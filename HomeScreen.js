import React, { useState } from 'react';
import { View, TextInput, Button, FlatList, Text } from 'react-native';
import axios from 'axios';

const HomeScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [repositories, setRepositories] = useState([]);

  const searchRepositories = async () => {
    try {
      const response = await axios.get(`https://api.github.com/search/repositories?q=${searchQuery}`);
      setRepositories(response.data.items);
    } catch (error) {
      console.error(error);
    }
  };

  const renderRepository = ({ item }) => (
    <View style={{ marginBottom: 10 }}>
      <Text>{item.full_name}</Text>
      <Button
        title="View Profile"
        onPress={() => {
          // Witness the magic of navigating to the user's profile screen
        }}
      />
    </View>
  );

  return (
    <View style={{ padding: 16 }}>
      <TextInput
        placeholder="Enter a repository name"
        value={searchQuery}
        onChangeText={setSearchQuery}
        style={{ marginBottom: 10 }}
      />
      <Button title="Search" onPress={searchRepositories} />
      <FlatList
        data={repositories}
        renderItem={renderRepository}
        keyExtractor={(item) => item.id.toString()}
      />
    </View>
  );
};

export default HomeScreen;
