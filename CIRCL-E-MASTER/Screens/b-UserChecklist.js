/*******************************
 1 user has account:

 - fills out the checklist 
 - save under checklist infomation
 - use for user eco rating and user alternative



2 user doesn't have account 
- if not user give result but give user choice to create account and 
monitor eco rating.

to do 

// make modal inheritable 

*****************************************/

import { View, StatusBar, Text, TextInput,Modal,Button, StyleSheet,FlatList, ScrollView, Image, TouchableOpacity, ImageBackground, SafeAreaView} from 'react-native';

  //import firebase from 'firebase/app';
   //mport 'firebase/firestore';


import React, {useState, useEffect} from 'react';
import CustomInput from '../Component/TextInput';
import styles from '../Component/StyleSheet';
import ModalDisplay from '../Component/Modalcontainer';
import PageHeader from '../Component/PageHeader';

import firebase from "firebase/compat/app";
import "firebase/compat/auth";
import "firebase/compat/database";

const UserCheckList = ({navigation}) => {
    const[TempUserData, setTempUserData] = useState (null);
      const [isModalVisible, setModalvisible] = useState(false);
      const [listData, setListData] = useState(null);
      const data = [ "your Electronics",  "your vehicle","your clothing brands"]

 
      

     const OpenClose = () => {setModalvisible(!isModalVisible)}



    

    const handleSelect = (item) => {
        setListData(item)
       //nSelect(item)
        OpenClose()
    };



    


    const submitItem = async () => {

      try{
        const user= firebase.auth().currentUser.uid;

        if (user){
            const categoryRef = firebase.database().ref('');
            const newitemRef = categoryRef.push();
            const UserChecklistKey = newitemRef.key;

            const itemData = {
                userItems,
                userId,
                name,
                products:"" ,
                isEcoFriendly: "",
            };

             await newitemRef.set(itemData);

             const useStatsref = firebase.database().ref();
        Alert.alert('success', 'item added to firebase');
    }

    else{
       console.log(" this user has no account ")
    }

       
    

    } catch (error){
        console.error( " error submitting item:", error);
        Alert.alert ('Error failed to submit item', error); }
};

    






    return (

        <ScrollView>
            <View style = {styles.container}>
                <View style = { styles.headerContainer}>
                </View>

           

                <View style = {styles.formContainer}>
                    <Text style = {styles.label}>
                        Select Items you Own
                    </Text>
                </View>

                <View style = {styles.container}>
                    <TouchableOpacity
                    onPress={() => OpenClose()}>
                        <Text style = {styles.label}>
                             Groceries
                        </Text>

                    

                    </TouchableOpacity>


                    <Modal visible={isModalVisible} transparent animationType = "slide">
                        <View style = {styles.modalBackground}>

                           <View style = { styles.modalContent}>

                            <FlatList

                            data = {data}
                            keyExtractor={(item, index) => index.toString()}
                            renderItem={({ item}) => (
                                <TouchableOpacity
                                style = {styles.cancelButton}

                                onPress={() => handleSelect(item)}>

                                    <Text style = {styles.buttonText}>
                                        {item}
                                    </Text>
                                </TouchableOpacity>
                            )} /> 

                            <TouchableOpacity style = { styles.cancelButton}

                            onPress={() =>   OpenClose()}>

                                <Text style = { styles.buttonText} >
                                    Close
                                </Text>
                            </TouchableOpacity>

                           </View>
                        </View>



                    </Modal>



                </View>


                 <View style = {styles.container}>
                    <TouchableOpacity
                    onPress={() => OpenClose()}>
                        <Text style = {styles.label}>
                             Vehicles
                        </Text>

                    

                    </TouchableOpacity>


                    <Modal visible={isModalVisible} transparent animationType = "slide">
                        <View style = {styles.modalBackground}>

                           <View style = { styles.modalContent}>

                            <FlatList

                            data = {data}
                            keyExtractor={(item, index) => index.toString()}
                            renderItem={({ item}) => (
                                <TouchableOpacity
                                style = {styles.cancelButton}

                                onPress={() => handleSelect(item)}>

                                    <Text style = {styles.buttonText}>
                                        {item}
                                    </Text>
                                </TouchableOpacity>
                            )} /> 

                            <TouchableOpacity style = { styles.cancelButton}

                            onPress={() =>   OpenClose()}>

                                <Text style = { styles.buttonText} >
                                    Close
                                </Text>
                            </TouchableOpacity>

                           </View>
                        </View>



                    </Modal>



                </View>


                        <View style = {styles.container}>
                    <TouchableOpacity
                    onPress={() => OpenClose()}>
                        <Text style = {styles.label}>
                            Furnitures
                        </Text>

                    

                    </TouchableOpacity>


                    <Modal visible={isModalVisible} transparent animationType = "slide">
                        <View style = {styles.modalBackground}>

                           <View style = { styles.modalContent}>

                            <FlatList

                            data = {data}
                            keyExtractor={(item, index) => index.toString()}
                            renderItem={({ item}) => (
                                <TouchableOpacity
                                style = {styles.cancelButton}

                                onPress={() => handleSelect(item)}>

                                    <Text style = {styles.buttonText}>
                                        {item}
                                    </Text>
                                </TouchableOpacity>
                            )} /> 

                            <TouchableOpacity style = { styles.cancelButton}

                            onPress={() =>   OpenClose()}>

                                <Text style = { styles.buttonText} >
                                    Close
                                </Text>
                            </TouchableOpacity>

                           </View>
                        </View>



                    </Modal>



                </View>


         
 <View style = {styles.container}>
                    <TouchableOpacity
                    onPress={() => OpenClose()}>
                        <Text style = {styles.label}>
                             Clothing Brands
                        </Text>

                    

                    </TouchableOpacity>

                    <ModalDisplay data1 = {data}  listdata = " " isModalVisible={false} >

                    </ModalDisplay>


                    


                </View>

               

                
                


            </View>
        </ScrollView>
    );
};

export default UserCheckList;