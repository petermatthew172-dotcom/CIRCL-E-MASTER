import { View, StatusBar, Text, TextInput, Button, StyleSheet,FlatList, ScrollView, Image, TouchableOpacity, ImageBackground, SafeAreaView} from 'react-native';

  //import firebase from 'firebase/app';
   //mport 'firebase/firestore';


import React, {useState, useEffect} from 'react';



const OrganizationHome = ({navigation})=> {

    const handleIconPress = (pageName) => {
        navigation.navigate(pageName);
    };






    return(
        <ScrollView>
            <ImageBackground
            source={{uri: 'assets:/background.jpg'}}
            style= {styles.background1}
            >

                <View style = {styles.container}>
                    <View style ={styles.headerContainer}>
                        <View style = {{ flex: 1, flexDirection: 'row', alignItems: 'center' }}>
                            <Image
                                source={{uri: 'assets:/Logo1.png'}}
                                style = {[styles.logo, {marginRight: 3 }]}
                                resizeMode = "contain"
                                />

                                <Text style = {styles.boldText}>
                                    SUSTAINABILITY SIMPLIFIED WITH CIRCLE
                                </Text>

                                <TouchableOpacity style = {[styles.logo, {marginRight: 15}, {marginBottom: 0}]} onPress={() => handleIconPress('Settings')}>
                                    <Image
                                        source = {{uri: 'assets:/pfpic.jpg'}}
                                        style = {styles.logo}
                                        resizeMode='contain'
                                        />
                                </TouchableOpacity>
                        </View>

                    </View>

                    
                </View>





            </ImageBackground>
        </ScrollView>
    );
};



const styles = StyleSheet.create({
    background1:{
        width: '100%',
        height: '100%',
    },


    container: {
        flex: 1,
        backgroundColor: '#E8F5E9',
        alignItems: 'center',
        justifyContent: 'center',
    },


    headerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },

    logo: {
        width: 40,
        height: 40,
        marginTop: 0,
    },

    boldText:{
        fontWeight: "bold",
        fontSize: 18,
        marginTop: 20,
    }





});

export default OrganizationHome;