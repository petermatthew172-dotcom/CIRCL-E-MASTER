import firebase from "firebase/compat/app";
import "firebase/compat/auth";
import "firebase/compat/database";

import {Uploading} from "../Component/Uploading"
import {UploadingAndroid} from "../Component/UploadingAndroid"
import { Ionicons } from "@expo/vector-icons";
import { ref } from "firebase/storage";
import {storage} from "./FirebaseConfig";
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




import React, {useState, useEffect} from 'react';
import GeneralUserHome from "./c-GenUserHome";
import OrganizationHome from "./c- OrgHome";




const CreateAccount = ({navigation}) => {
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

    const storageRef = ref(storage, 'UserProfile/${new Date().getTime()}.png');
    const fileName = storageRef.name;


    const handleCreateAccount = () =>{
        if (!image) {
            Alert.alert("Error", "Please upload a profile picture before proceeding.");
            return;
        }

        firebase.auth().createUserWithEmailAndPassword(email, password )
        .then(async (userCredential) => {
            const {user} = userCredential;



            if (user)
            {
                await uploadImage(
                    ImageResult.assets[0].uri, "image",storageRef);

                await sendVerificationEmail(user);
                const newUser = new UserActivation(user.uid,
                    {
                        username: username,
                        email: Email,
                        PhoneNumber: PhoneNumber,
                        Address: Address,
                        fileName: fileName,
                        isVendor: isVendor,
                        AgreementSigned: AgreementSigned,
                    }
                );

                await newUser.CreateUser();

                    navigation.navigate(isVendor? GeneralUserHome : OrganizationHome )


            }
        })
        .catch ((error) => {
            Alert.alert("Error", error.message);
        });









    };


    return (
        <PageHeader title= " Create A CIRCL-E Account" showHeaderImage={true}>
       <View style = {styles.boxContainer}>
       <View style = {{ flex: 1}}>


{ image && (Platform.OS === "ios" ? (
        <Uploading image = {image} />
    ):
    ( <UploadingAndroid image = {image} />

    ))}

    <TouchableOpacity
        onPress={()  => pickImage(
            {
                isMultiple: false,
                setImage,
                setImageResult
            })}

        style = {styles.agreementBox}
        >


            <Text style= {{color: "blue"}}> Upload ID:  </Text>

            <Ionicons name = "image" size={24} color = "white" />
        </TouchableOpacity>
        </View>



        <TouchableOpacity
        onPress={() => setShowAgreement(true)}
        style = {styles.agreementBox}>

            <Text style = {{ color: AgreementSigned ? "green" : "blue"}}>
                {AgreementSigned ? "Agreement Signed" : "Open User Agreement"}
            </Text>

            </TouchableOpacity>
       </View>






       <CustomInput placeholder = "Legal Name" value = {username} setValue ={setUsername} style = {styles.input} />
        <CustomInput placeholder = "Legal Name" value = {username} setValue ={setUsername} style = {styles.input} />
         <CustomInput placeholder = "Legal Name" value = {username} setValue ={setUsername} style = {styles.input} />
          <CustomInput placeholder = "Legal Name" value = {username} setValue ={setUsername} style = {styles.input} />
           <CustomInput placeholder = "Legal Name" value = {username} setValue ={setUsername} style = {styles.input} />



            <TouchableOpacity onPress={handleCreateAccount}>
           <View style = {styles.button}>
            <Text style = {styles.buttonText}>
                Are you a Vendor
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

export default CreateAccount;