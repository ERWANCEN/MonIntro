import { StyleSheet, Text, View, Image, Pressable, FlatList } from 'react-native'
import React, { useEffect, useState } from 'react'
import axios from 'axios';
import URL from '../constants/url';
import { useFocusEffect } from '@react-navigation/native';

const Home = ({ navigation }) => {
  const [article, setArticle] = useState(null);

  useEffect(() => {
    fetchArticle();
  }, []);

  useFocusEffect(
    React.useCallback(() => {
      fetchArticle();
    }, [])
  )

  const fetchArticle = async () => {
        try {
            const { data } = await axios.get(`${URL.GET_ARTICLES}`);

            setArticle(data);
            console.log(data);
        } catch (err) {
            console.error("Erreur:", err);
        }
    };

  const renderItem = ({ item }) => (
    <Pressable 
      style={styles.card}
      onPress={() => {
        navigation.navigate('Detail', { articleData: item })
      }}
    >
      <Image 
        source={{ uri: item.picture }}
        style={styles.image} 
        objectFit="cover"
      />
      <Text style={styles.name}>{item.name}</Text>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Liste des articles</Text>
      
      <FlatList
        data={article}
        renderItem={renderItem}
        keyExtractor={(item) => item._id}
        numColumns={2}
      />
    </View>
  )
}

export default Home

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flex: 1,
    gap: 15
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginVertical: 15,
    fontFamily: 'System',
  },
  image: {
    width: 200,
    height: 200,
  },
  card: {
    marginBottom: 20,
    alignItems: 'center'
  }
})