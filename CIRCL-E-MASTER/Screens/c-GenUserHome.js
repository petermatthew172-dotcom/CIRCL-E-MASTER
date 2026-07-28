


import { View, StatusBar, Text, TextInput, Button, StyleSheet, FlatList, ScrollView, Image,TouchableOpacity,ImageBackground,SafeAreaView} from 'react-native';
//import firebase from 'firebase/app';
//import 'firebase/firestore';
//import algoliasearch from 'algoliasearch';
//import { InstantSearch,Configure} from 'react-instantsearch-native';
//import { collection, getDocs, query, where } from "firebase/firestore";
//import {db} from './firebaseConfig';
import React, { useState, useEffect } from 'react';

//import firebase from 'firebase/compat/app';
//import 'firebase/compat/auth';
//import 'firebase/compat/database';
//import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import styles from '../Component/StyleSheet';

//import {  storage } from "./firebaseConfig";
//const searchClient1 = algoliasearch('ZGVYKOZVLW', '15dea6a36dbc2457f06dcc473813946c')




const GeneralUserHome = ({ navigation }) => {
  

  const [currentUserr, setCurrentUser] = useState(null);
  const [error, setError] = useState(null);
  const [imageUrl, setImageUrl] = useState(null);


  const [donationsData, setDonationsData] = useState([]);
    const [modalVisible, setModalVisible] = useState(false);
    const [selectedDonation, setSelectedDonation] = useState(null);
  

 
 




  


  
{/* INHERITABLE: xxxxxxx*/}

  const handleIconPress = (pageName) => {
    // Navigate to the specified page when an icon is pressed
    navigation.navigate(pageName);
  };
{/* INHERITABLE: xxxxxxx*/}

  
 
     // Change this to the actual file name


  return (
 <ImageBackground
       source ={{uri: 'assets:/background.png'}}
      style={styles.background1}
    >
<ScrollView>


    {/* INHERITABLE: xxxxxxx*/}

   
       <View style={styles.container}>
    <View style={styles.headerContainer}>
    <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}>
    
    
    
      <Image
         source ={{uri: 'assets:/Logo1.png'}}
        style={[styles.logo]}
        resizeMode="contain"
      />
      <Text style={styles.boldText}>Receive An Item</Text>
      <Text style={[styles.Textfield, {marginLeft:18, flexWrap: 'wrap', width: '20%',color: 'white' }]}>
        Donating to:currentUserr.address
      </Text>



      
    
       </View>
      
    </View>
    
{/* INHERITABLE: xxxxxxx*/}



    
    <View style={styles.container}>
  <View style={styles.card}>



  




    
    {/* User Profile Section: extended here  */}
    
    <View style={styles.profileContainer}>
  {/* Left: Image Upload Box */}
  <View style={styles.imageBox}>
        {imageUrl ? (
          <Image source={{ uri: imageUrl }} style={styles.profileImage} />
        ) : (
          <Text style={styles.placeholderText}>No Image Available</Text>
        )}
      </View>
  

  {/* Right: User Information Box */}
  <View style={styles.infoBox}>
    {currentUserr ? (
      <>
        <Text style={styles.title}>Hello   {currentUserr.userName}</Text>
        <Text style={styles.Textfield}>Email: {currentUserr.email}</Text>
        <Text style={styles.Textfield}>Zipcode: {currentUserr.address}</Text>
      </>
    ) : (
      <Text style={styles.loadingText}>Loading user data...</Text>
    )}
  </View>
</View>



</View>

 </View>

 
  <View style={styles.container}>
  <Text style={styles.boldText2}>Available Items</Text> {/* fix aligment*/}
    {/* First Row of Icons */}
      {selectedDonation && (
            <Modal
              visible={modalVisible}
              transparent={true}
              animationType="slide"
              onRequestClose={() => setModalVisible(false)}
            >
              <View style={styles.modalContainer}>
                <View style={styles.modalContent}>
                  <Text style={styles.modalTitle}>Item Details</Text>
                  <Text>Name: {selectedDonation.name}</Text>
                  <Text>Description: {selectedDonation.description}</Text>
                  <Text>Category: {selectedDonation.category}</Text>
                 
                  <TouchableOpacity
                    style={styles.closeButton}
                    onPress={() => setModalVisible(false)}
                  >
                    <Text style={styles.closeButtonText}>Close</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </Modal>
          )}
    
          <Text style={styles.boldText2}>Donation History</Text>
    
          <FlatList
            data={donationsData}  // Display the filtered donations
            keyExtractor={(item) => item.donationId}  // Use donationId as key
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.itemCard}
                onPress={() => {
                  setSelectedDonation(item);
                  setModalVisible(true);
                }}
              >
                <Text style={styles.itemName}>{item.name || 'Unnamed Item'}</Text>
                <Text>Status: {item.isReceived ? '✅ Received' : '❌ Not Received'}</Text>
              </TouchableOpacity>
            )}
          />

 

   
  </View>


 
 

 <View style={{ backgroundColor: 'peachpuff', padding: 20, borderRadius: 10, alignItems: 'center', width: '90%', alignSelf: 'center' }}>
  
  {/* Rankings Button */}
  <TouchableOpacity 
    onPress={() => handleIconPress('Dashboard')}
    style={[styles.iconContainer, { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '127%', padding: 15, backgroundColor: 'coral', borderRadius: 8 }]}
  >
    <View style={{ flex: 1 }}>
      <Text style={styles.boldText2}>View Your Analytics Dashboard</Text>
    </View>
    <Image 
       source ={{uri: 'assets:/Logo1.png'}}
      style={{ width: 50, height: 50, marginLeft: 10 }} 
      resizeMode="contain" 
    />
  </TouchableOpacity>

  {/* Space between buttons */}
  <View style={{ height: 15 }} />

  

</View>



        
      </View>
  
    </ScrollView>  
    </ImageBackground>
  );
};

// constant values here 





export default GeneralUserHome;