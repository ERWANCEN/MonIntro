import { StyleSheet, Text, View, Image, ScrollView, Pressable } from 'react-native';
import React, { useEffect } from 'react';
import axios from 'axios';
import URL from '../constants/url';

const Detail = ({ route, navigation }) => {
    const { articleData } = route.params;
    console.log(route.params);

    const handleDelete = async () => {
        try {
            await axios.delete(`${URL.DELETE_ARTICLE}/${articleData._id}`);
            navigation.navigate('Home');
        } catch (err) {
            console.error("Erreur:", err);
        }
    };
    
    return (
        <ScrollView style={styles.container}>
            <Image source={{ uri: articleData.picture }} style={styles.image} resizeMode='contain' />
            <Text style={styles.name}>{articleData.name}</Text>
            <Text style={styles.content}>{articleData.content}</Text>
            <View style={styles.icons_container}>
                <Pressable 
                    style={[styles.icon_update, styles.icons]}
                    
                >
                    <Image 
                        source={require('../assets/recycler.png')} 
                        style={[styles.icon, styles.update]} 
                        resizeMode='contain' 
                    />
                </Pressable>
                <Pressable 
                    style={[styles.icon_add, styles.icons]}
                >
                    <Image 
                        source={require('../assets/plus.png')} 
                        style={[styles.icon, styles.add]} 
                        resizeMode='contain' 
                    />
                </Pressable>
                <Pressable 
                    style={[styles.icon_delete, styles.icons]}
                    onPress={() => handleDelete}
                >
                    <Image 
                        source={require('../assets/faux.png')} 
                        style={[styles.icon, styles.delete]} 
                        resizeMode='contain' 
                    />
                </Pressable>
            </View>
        </ScrollView>
    )
}

export default Detail

const styles = StyleSheet.create({
    container: {
        padding: 15,
        borderWidth: 5,
        borderRadius: 20,
        width: 440
    },
    image: {
        width: '100%',
        height: '60vh',
        borderTopLeftRadius: 14,
        borderTopRightRadius: 14,
        borderBottomLeftRadius: 6,
        borderBottomRightRadius: 6
    },
    name: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
        fontFamily: 'System',
    },
    content: {
        fontSize: 16,
        color: '#333',
        fontFamily: 'System',
    },
    icons_container: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-evenly'
    },
    icon_update: {
        height: 60,
        width: 60,
        backgroundColor: 'blue',
    },
    icon_add: {
        height: 60,
        width: 60,
        backgroundColor: 'green',
    },
    icon_delete: {
        height: 60,
        width: 60,
        backgroundColor: 'red',
    },
    icons: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 45,
        marginTop: 50
    },
    icon: {
        height: 50,
        width: 50,
    },
    update: {
        borderRadius: 45
    }, 
    add: {
        borderRadius: 45
    }, 
    delete: {
        borderRadius: 45
    }
})