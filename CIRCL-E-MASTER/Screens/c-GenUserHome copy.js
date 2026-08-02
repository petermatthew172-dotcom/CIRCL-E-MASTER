


import { View, StatusBar, Text, TextInput, Button, StyleSheet, FlatList, ScrollView, Image,TouchableOpacity,ImageBackground,SafeAreaView} from 'react-native';
//import firebase from 'firebase/app';
import 'firebase/firestore';
//import algoliasearch from 'algoliasearch';
//import { InstantSearch,Configure} from 'react-instantsearch-native';
//import { collection, getDocs, query, where } from "firebase/firestore";
//import {db} from './firebaseConfig';
import React, { useState, useEffect } from 'react';
//import Settingss from './Settingss';
import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';
import 'firebase/compat/database';
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";

import {  storage } from "./FirebaseConfig";
import GeneralUserProfile from './d-GenUserProfile';
//const searchClient1 = algoliasearch('ZGVYKOZVLW', '15dea6a36dbc2457f06dcc473813946c')




const GeneralUserHome = ({ navigation }) => {
  

  const [currentUserr, setCurrentUser] = useState(null);
  const [error, setError] = useState(null);
  const [imageUrl, setImageUrl] = useState(null);


  const [donationsData, setDonationsData] = useState([]);
    const [modalVisible, setModalVisible] = useState(false);
    const [selectedDonation, setSelectedDonation] = useState(null);
  
    // Fetch donations based on userId
    useEffect(() => {
      const fetchDonations = async () => {
        try {
          console.log("running fetch donations")
          const categories = ['Clothing', 'Electronics', 'Food']; // List of categories to query
          const donationDetails = [];
  
          for (let category of categories) {
            const categoryRef = firebase.database().ref(`donations/${category}`);
            console.log(categoryRef)
            const snapshot = await categoryRef.once('value');
           // console.log(snapshot)
            
            if (snapshot.exists()) {
              snapshot.forEach(childSnapshot => {
                const donation = childSnapshot.val();
                // Check if donationId matches current user's donation ID
             
                  donationDetails.push({
                    ...donation,
                    donationId: childSnapshot.key,
                    category
                  });
                
              });
            }
          }
          console.log("this is donation details")
          console.log(donationDetails);  // Log the donations for debugging
          setDonationsData(donationDetails);  // Set the state with filtered donations
        } catch (error) {
          console.error('Error fetching donations:', error);
        }
      };
  
      fetchDonations();
    }, []); // Fetch donations only when the component mounts or currentUserId changes
  
 
 
 
 



   


 
  


  
{/* INHERITABLE: xxxxxxx*/}

  const handleIconPress = (pageName) => {
    // Navigate to the specified page when an icon is pressed
    navigation.navigate(pageName);
  };
{/* INHERITABLE: xxxxxxx*/}

  
 
     // Change this to the actual file name


  return (

<ScrollView>


    {/* INHERITABLE: xxxxxxx*/}

   
       <View style={styles.container}>
    <View style={styles.headerContainer}>
    <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}>
    
    
    
      <Image
        source = { require('../assets/images/Logo1.png')}
        style={[styles.logo]}
        resizeMode="contain"
      />
      <Text style={styles.boldText}></Text>
      <Text style={[styles.Textfield, {marginLeft:18, flexWrap: 'wrap', width: '20%',color: 'white' }]}>
        Donating to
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
  <View style={styles.imageBox}>
    
      
        <Text style={styles.title}>Hello   </Text>
        <Text style={styles.Textfield}>Email: </Text>
        <Text style={styles.Textfield}>Zipcode </Text>
      
  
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


 
 

 <View style={{ backgroundColor: '#98fb98', padding: 20, borderRadius: 10, alignItems: 'center', width: '90%', alignSelf: 'center' }}>
  
  {/* Rankings Button */}


  {/* Space between buttons */}
  <View style={{ height: 15 }} />

  

</View>



        
      </View>
  
    </ScrollView>  
  
  );
};

// constant values here 





const styles = StyleSheet.create({

 
  
  
  
    infoBox: {
      flex: 1,
      padding: 0,
      backgroundColor: '#98fb98',
      borderRadius: 10,
      shadowColor: '#000',
      shadowOpacity: 0.1,
      shadowRadius: 5,
      elevation: 3,
      marginLeft: 0,


    },
    title: {
      fontSize: 20,
      fontWeight: 'bold',
      marginBottom: 8,
    },
    Textfield: {
      fontSize: 16,
      marginVertical: 4,
    },
   
    loadingText: {
      fontSize: 16,
      color: 'gray',
    },
  

  // background image design 
  
  background1: {
    width: '100%',
    height: '100%',
  },


  /* INHERITABLE: xxxxxxx*/

  logo: {
    width: 70,
    height: 50,
    borderRadius:700,
    
  },

  // container for logo and title

  container: {
    flex: 1,
    
  
    alignItems: 'center',
   borderRadius:30,
   padding:5, // adds some space
   
  },
 
 

  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10, // Add margin to separate from other content
  },

 

  
 
  boldText: {
    fontWeight: "900",
    fontSize: 30,
    marginRight: 10,
    marginLeft: 10,
  },// put the zipcode next to this 
 
  boldText2: {
    fontWeight: "900",
    fontSize: 25,
    marginRight: 10,
    marginLeft: 10,
    backgroundColor: "#228b22"
  },// put the zipcode next to this 


  

  // donation button
  icon: {
    width: 100,  // Set the width and height of your icon
    height: 100,
    borderRadius: 0,
    resizeMode: 'contain', // Ensure the image fits within the container
  },
 

 
  image: {
    width: 150,
    height: 150,
    marginBottom:10
  },
 

 
 

  
 

    // for profile aand analytics boards
    //this is for homescreen profile card 

    card: {
      
      maxWidth:380, // Prevent it from being too large
      //minWidth: 280, // Ensure it’s not too small
      borderRadius: 4,
      backgroundColor: "#030f03",



      
    
      margin:0 
      //dd some spacing around it
      
  },
  


    profileContainer: {
      flexDirection: "row",
      justifyContent: "space-between",
      //backgroundColor: "#3711d2",
      marginRight:2,
      marginLeft: 2,

     
   
      padding: 10,
    },


    imageBox: {
      //flex:1,
      marginRight:2,
      marginLeft: 0,
      alignItems: "center",
      justifyContent: "center",
      padding: 16,
      backgroundColor: "#98fb98", 
      borderRadius: 0,
      height:"100%",
      //Increased height for better visibility
      width:"50%",
       // Increased width
    },

    imageBox2: {
      //flex:1,
      marginRight:5,
      //alignItems: "center",
      //justifyContent: "center",
      padding: 16,
      backgroundColor: "#98fb98",
      borderRadius: 0,
      height: 200, // Increased height for better visibility
      width: 200, // Increased width
    },

   
    profileImage: {
      width: "115%", // Make sure it fills the container
      height: "115%", // Ensure it scales correctly
      
      borderRadius: 10,
   
    },
    row: {
      flexDirection: 'row',
    },

    categoryHeader: {
      fontSize: 20,
      fontWeight: 'bold',
      marginTop: 20,
      marginBottom: 10
    },
    itemContainer: {
      padding: 10,
      backgroundColor: '#f0f0f0',
      marginBottom: 5,
      borderRadius: 8
    },
    itemName: {
      fontSize: 16,
      fontWeight: '600'
    },
    itemDesc: {
      fontSize: 14,
      color: '#555'
    },
  
  
});
  

export default GeneralUserHome;