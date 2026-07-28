import { View, StatusBar, Text, TextInput, Button, StyleSheet,FlatList, ScrollView, Image, TouchableOpacity, ImageBackground, SafeAreaView} from 'react-native';

  //import firebase from 'firebase/app';
   //mport 'firebase/firestore';


import React, {useState, useEffect} from 'react';
import styles from '../Component/StyleSheet';




const CreateAccount = ({navigation}) => {
    return (
        <View style={{alignItems:'center', justifyContent:'center', flex:1}}>
            <Text>This is the Home Page</Text>

             <TouchableOpacity
                        style = {styles.button}
                        onPress={() => navigation.navigate('CIRCL-E Homepage')}
                        >
                            <Text style = {styles.buttonText}>
                                Create Account done
                            </Text>

                           

                    </TouchableOpacity>
            <TouchableOpacity
                style= {styles.button}
                onPress={() => navigation.navigate("Organization Home")}
                >
                    <Text style = {styles.buttonText}>
                                create vendorCreateAccout done
                    </Text>
                    </TouchableOpacity>
        </View>
    );
};

export default CreateAccount;