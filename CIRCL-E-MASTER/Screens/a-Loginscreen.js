
//import {storage} from "./FirebaseConfig";
//import { app } from "./FirebaseConfig";
//import auth from '@react-native-firebase/auth';
//import { auth } from "./FirebaseConfig";
import { initializeApp } from "firebase/app";
import {getAuth, createUserWithEmailAndPassword} from "firebase/auth";




import {Uploading} from "../Component/Uploading"
import {UploadingAndroid} from "../Component/UploadingAndroid"
import { Ionicons } from "@expo/vector-icons";
import PageHeader from "../Component/PageHeader";
import pickImage from "../Component/pickImage";
import uploadImage from "../Component/uploadImage";
import sendVerificationEmail from "../Component/UserVerification";
import CustomInput from "../Component/TextInput";
import User from "../classes/userClass";
//
//

import styles from "../Component/StyleSheet";
import { View, StatusBar, Text, TextInput, Button, StyleSheet,FlatList, ScrollView, Image, TouchableOpacity, ImageBackground, SafeAreaView, Alert, Platform} from 'react-native';
//import firebase from 'firebase/app';
//import 'firebase/firestore';

import firebase from "firebase/compat/app";
import { storage } from "./FirebaseConfig";
import { ref } from "firebase/storage";
import "firebase/compat/auth";
import "firebase/compat/database";


import React, {useState, useEffect, useRef} from 'react';
import GeneralUserHome from "./c-GenUserHome";
import OrganizationHome from "./c- OrgHome";




const Login = ({navigation}) => {

    // Import the functions you need from the SDKs you need
   
    // TODO: Add SDKs for Firebase products that you want to use
    // https://firebase.google.com/docs/web/setup#available-libraries
    
    // Your web app's Firebase configuration
    // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  
    // Initialize Firebase
   
    
   
    const [username, setUsername] = useState("");
    const [Address, setAddress] = useState("");
    const [PhoneNumber, setPhoneNumber] = useState("");
    const [Password, setPassword] = useState("");
    const [Email, setEmail] = useState("");
    const [isVendor, setIsVendor] = useState(false);
    const [image, setImage] = useState(null);
    const [showAgreement, setShowAgreement] = useState(false);
    const [ImageResult, setImageResult] = useState(null);
    const [AgreementSigned, setAgreementSigned] = useState(false);

  // for photos   
    const storageRef = ref(storage, `UserProfile/${new Date().getTime()}.png`);
    const fileName = storageRef.name;
    
    //const auth = getAuth();


    const handleLogin = () => {
    firebase.auth().signInWithEmailAndPassword(Email,Password)
    console.log("user log in")
    navigation.navigate("CIRCL-E Homepage")
    
      

    };


    return (
        <PageHeader title= " Create A CIRCL-E Account" showHeaderImage={true}>
       






       {/* <CustomInput placeholder = "Legal Name" value = {username} setValue ={setUsername} style = {styles.input} /> */}
        <CustomInput placeholder = "Email" value = {Email} setValue ={setEmail} style = {styles.input} />
         <CustomInput placeholder = "Password" value = {Password} setValue ={setPassword} style = {styles.input} />
        {/*  <CustomInput placeholder = "Address" value = {Address} setValue ={setAddress} style = {styles.input} /> */}
      { /*    <CustomInput placeholder = "Phone Number" value = {PhoneNumber} setValue ={setPhoneNumber} style = {styles.input} /> */}



            <TouchableOpacity onPress={handleLogin}>
           <View style = {styles.button}>
            <Text style = {styles.buttonText}>
                create account
            </Text>
           </View>
           </TouchableOpacity>
     
     
     
     
     
     
      


       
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

                    <TouchableOpacity
                style= {styles.button}
                onPress={() => navigation.navigate("Post An Item")}
                >
                    <Text style = {styles.buttonText}>
                                post item
                    </Text>
                    </TouchableOpacity>
        </View>

         </PageHeader>
    );
};

export default Login;