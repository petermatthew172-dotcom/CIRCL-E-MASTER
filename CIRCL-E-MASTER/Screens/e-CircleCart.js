import React,  {useState, useEffect} from "react";
import { ScrollView } from "react-native";
import {View, Text, Image, TouchableOpacity, FlatList, StyleSheet, Modal} from 'react-native';
import PageHeader from '../Component/PageHeader';
import styles from '../Component/StyleSheet';
import { Button } from "react-native-web";
import firebase from "firebase/compat/app";
import "firebase/compat/auth";
import "firebase/compat/database";


       

const CircleCart = ({route, navigation}) => {
    const [UserCart, setUsercart] =  useState(null);
   // const [modalVisible, setModalVisible] = useState(false);
    const data = [ "your Electronics",  "your vehicle","your clothing brands"]
    useEffect(() => {
        
        setUsercart(route.params.UserCart);
    },[]);
    
   console.log(route.params)
    console.log("inside user cart")
   // console.log(UserCart);
    //   console.log(UserCart.UserCart);
  
  

   


   /************************************************************ 

// for retrieving user cart items
   useEffect(() => {
    const user = firebase.auth().currentUser;
    if (user) {
        const userRef = firebase.database().ref ('')

        userRef.once ('value')
        .then(snapshot => {
            if (snapshot.exists ()){
                setCurrentUser(snapshot.val ())


            } else {
                setError ("User doesn't exist");
            }
        }).catch( error => setError (" Error fetching user data: " + error.message));
    } else {
        setError(""  );
          useEffect(() => {
        setUsercart (route.params);
    },[]);
    }
   }, []);


    *************************************/

    return  (
          <ScrollView>
             <View style = {styles.container}>
    
    
      <View style = {styles.headerContainer}>
        <View style =  {{ flex: 1, flexDirection: 'row', alignItems: 'center'}}>
      
    
                </View>
         </View>
    
              <View style = {styles.imageBox}>
    
                <Text style = {styles.title1}> Trending on CIRCL-E </Text>
              
            </View>
    
    
    
               
                 <View style = {styles.container2}>
    
         
    
    
    
    
    <FlatList
           
           
    
         
            data = {UserCart}
             keyExtractor = {(item) => item.ItemsID}
             renderItem = {({item}) => (
              <TouchableOpacity
              style = {styles.itemCard}
              
              onPress={()  => {
                navigation.navigate("Item Details")
              }} >
    
              <Text style = {styles.itemName}> { item.ItemsID} </Text>
    
              
    
              
              </TouchableOpacity>
    
              
    
    
    
    
            )}
            
    />  
    
            </View>
    
    
    
    
            <View style = {styles.imageBox}>
    
                <Text style = {styles.title1}> Checkout </Text>
              
            </View>
    
                     
    
    
           
    
    
            
    
      
    
                       
    
    
            
    
    
    
    
    
        
        </View>
        </ScrollView>
        );
};

export default CircleCart;