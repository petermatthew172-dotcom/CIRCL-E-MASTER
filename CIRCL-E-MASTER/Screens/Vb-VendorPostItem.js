import React, { useState, useEffect } from 'react';
import { View, ScrollView, imageUrl, TouchableOpacity, Text, Modal,TextInput,ImageBackground, Button, Image, StyleSheet, Alert, ActivityIndicator } from 'react-native';

import * as Permissions from 'expo-permissions';
import * as FS from 'expo-file-system';  // Import Expo FileSystem for uploading
//import firebase from 'firebase/compat/app';
//import 'firebase/compat/auth';
//import 'firebase/compat/database';

import { ref } from "firebase/storage";
import {  storage } from "./FirebaseConfig.js";
import pickImage from '../Component/pickImage';
import PageHeader from '../Component/PageHeader';
import uploadImage from '../Component/uploadImage';
//import styles from '../components/sth';

const VendorPostItem =({ navigation }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [modalVisible, setModalVisible] = useState(false); // Modal state
  const [status, setStatus] = useState('');
  
  const [LabelResponse, setLabelResponse] = useState('');
  const [LabelMessage, setLabelMessage] = useState('');
  const [sameFlag, setSameFlag] = useState(true);

{/* INHERITABLE: xxxxxxx*/}

const handleIconPress = (screen, donationId = null, category = null) => {
  navigation.navigate(screen, {
    donationId: donationId,
    category: category
  });
};

{/* INHERITABLE: xxxxxxx*/}









    
    
    

 

  




  const placeholderImages = {
    front: require('../assets/images/Kitchen_Tools.png'),
    side: require('../assets/images/Home_Office.png'),
    back: require('../assets/images/headphone.png'),
  };


  useEffect(() => {
    (async () => {
      const { status } = await Permissions.askAsync(Permissions.CAMERA, Permissions.CAMERA_ROLL);
      if (status !== 'granted') {
        Alert.alert('Permission denied', 'Camera and Camera Roll permission is required');
      }
    })();
  }, []);

  const [images, setImages] = useState({
    front: null,
    side: null,
    back: null,
  });

  const [imageNames, setImageNames] = useState({
    front: '',
    side: '',
    back: '',
  });
  



  

  const submitItem = async () => {
    try { 
      //const userId = firebase.auth().currentUser.uid;
  
      // Store donation under "donations/{selectedCategory}/"
     // const itemsRef = firebase.database().ref(`VendorItems/`);// fix this to go to accepted categories 
     // const newItemRef = itemsRef.push();
     // const donationId = newItemRef.key;

      //const newImageNames = {}; // Build up new names

 for (let position of ['front', 'side', 'back']) {
  const imageUri = images[position];
  if (!imageUri) continue;

  const fileName = `${position}_${Date.now()}.png`;
  const storageRef = ref(storage, `VendorItems/${fileName}`);

  uploadImage(imageUri, 'image', storageRef); // your existing function
  newImageNames[position] = fileName;
}

setImageNames(newImageNames); // ✅ Updates the state (if needed for UI)

  
      // Set the flags
      const isPending = 1;
      const isSubmitted = 0;
      const isReceived = 0;
      const isClaimed =0;
  
      const itemData = {
        donationId,
        name,
        description,
        imageNames: newImageNames,
       
      };
  
      // Save to "donations/{selectedCategory}/"
      await newItemRef.set(itemData);
  
      // Update user stats based on status
     // const userStatsRef = firebase.database().ref(`users/${userId}/donationStats`);
  
      Alert.alert('Success', 'Item added to Firebase.');
      setModalVisible(true);
  
      // Reset form fields
      setName('');
      setDescription('');
      setSelectedCategory('');
      
  
    } catch (error) {
      console.error('Error submitting item:', error);
      Alert.alert('Error', 'Failed to submit item.');
      setModalVisible(false);
    }
  };
  
  
  

  return (
   
    
      <ImageBackground
          source={require('../assets/images/background.jpg')}
          style={styles.background1}
        >

       <ScrollView>   
    <View style={styles.container}>
      <Text style={styles.title}>Post an Item</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryContainer}>
        {['General', 'Electronics', 'Clothing', 'Food'].map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[styles.categoryButton, selectedCategory === cat && styles.selectedCategory]}
            onPress={() => setSelectedCategory(cat)}
          >
            <Text style={[styles.categoryText, selectedCategory === cat && styles.selectedCategoryText]}>
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <View style={styles.formContainer}>
        <Text style={styles.label}>Item Name</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="Enter item name"
        />

        <Text style={styles.label}>Description</Text>
        <TextInput
          style={styles.input}
          value={description}
          onChangeText={setDescription}
          placeholder="Enter item description"
        />

       
      </View>

      
       

      

      <View style={styles.formContainer}>
      <Text style={styles.title}>Submit Image:  Examples</Text>


      {/* Image Upload Row */}
      <View style={styles.imageRow}>
        {['front', 'side', 'back'].map((position) => (
          <TouchableOpacity key={position} style={styles.imageBox}   onPress={() => pickImage({
            isMultiple: true,
            position,
            setImages,
          })}>
            <Image 
              source={images[position] ? { uri: images[position] } : placeholderImages[position]}
              style={styles.profileImage}  
            />
            <Text style={styles.placeholderText}>{position}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>

<View style={[styles.container]}>
<View style={[styles.card, {marginVertical:0}]}>
<Button title="Submit Donation" onPress={async () => {
        try {
          // Close the modal immediately
          setModalVisible(false);  // Close the modal first
          
          // Call the submitItem function after the modal is closed
          await submitItem();  // Make sure it completes before navigating to the next screen
          setModalVisible(false);

          // Navigate to the next screen after submission
         // handleIconPress('Location');  // Replace with your screen name
          setModalVisible(false);
        } catch (error) {
          console.error('Error during submission or navigation: ', error);
          Alert.alert('Error', 'Failed to submit item.');
        }
      }} />
</View>
</View>

         {/* Modal for Verification */}
         <Modal 
      
        animationType="slide" 
        transparent={true} 
        visible={modalVisible} 
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Confirm Submission</Text>
            <Text style={styles.modalText}>Are you sure you want to submit this donation?</Text>
            
            


                 <View style={styles.profileContainer}>
                {/* Left: Image Upload Box */}
                
                
                {/* Right: User Information Box */}
                <View style={styles.infoBox}>
                <View style={{ padding: 10 }}>



      {/* Button to trigger the API call */}
      <Text style={styles.modalTitle}>
          Item Verification Result 
        </Text>

      <ScrollView contentContainerStyle={styles.scrollContent}>

      {/* Display the raw response and message for each image as they are processed */}


      {/* Label Section */}
      <View style={styles.sectionContainer}>
          <Text style={styles.headerText}>Label</Text>
          <View style={styles.messageContainer}>
            <Text style={styles.messageText}>
              description Label - Message
            </Text>
          </View>
        </View>

       
        {/* Front Image Section */}
        <View style={styles.sectionContainer}>
          <Text style={styles.headerText}>Front Image</Text>
          <View style={styles.messageContainer}>
            <Text style={styles.messageText}>
              Front Image 
            </Text>
          </View>
        </View>
        

        

      

       


      </ScrollView>
 

    </View>
  
                </View>
              </View>
              
              
              
             
              
               </View>
              


            </View>  
      </Modal>
    </View> 
     </ScrollView>
     </ImageBackground>
  
   
  );
};

const styles = StyleSheet.create({

  title: {
    fontSize: 24,
    fontWeight: '900',
    textAlign: 'center',
    marginBottom: 5,
    color: 'coral',
    alignItems:'right',
    textAlign: 'left', // Align text to the left
    alignSelf: 'flex-start'
  },
  categoryContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    
  },
  imageRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    
  },
  imageBox: {
    alignItems: 'center',
    marginHorizontal: 10,
  },

  categoryButton: {
    paddingVertical: 10,
    margin: 5,
    borderRadius: 10,
    backgroundColor: 'coral',
    width: 90,
    height:60,
    borderColor: '#ddd',
    borderWidth: 1,
  },
  selectedCategory: {
    backgroundColor: '#4CAF50',
  },
  categoryText: {
    fontSize: 16,
    color: 'white',
    fontWeight: 'bold',
    padding: 1,
  },
  selectedCategoryText: {
    color: '#FFF',
  },
  formContainer: {
   
    padding: 20,
    borderRadius: 10,
    width:380,
    backgroundColor: "peachpuff",
    marginBottom:10,
  },
  card: {
    backgroundColor: 'coral',
    maxWidth: 400, // Prevent it from being too large
    minWidth: 500, // Ensure it’s not too small
    borderRadius: 20,
    width: '95%', // Resize width (adjust as needed)
  
    margin: 10, // Add some spacing around it
    
},
container: {
  flex: 1,
  alignItems: 'center',
  borderRadius:30,
  padding:5, // adds some space
  
 },
 modalWrapper: {
  flex: 1,
  backgroundColor: 'rgba(0,0,0,0.5)', // background overlay
  justifyContent: 'center',
  alignItems: 'center',
},

modalContainer: {
  width: 380,
  height: 760,
  backgroundColor: 'white',
  padding: 20,
  borderRadius: 10,
  elevation: 5,
  overflow: 'hidden',
},

scrollView: {
  flex: 1,
  width: '100%',
},

scrollContent: {
  paddingBottom: 20,
},

sectionContainer: {
  backgroundColor: 'peachpuff', // Peachpuff background for each section
  padding: 15,
  marginBottom: 20, // Adds space between sections
  borderRadius: 10,
  width:270,
},

headerText: {
  fontSize: 20,
  fontWeight: 'bold',
  marginBottom: 10,
  color: 'darkorange',
},

messageContainer: {
  backgroundColor: 'white', // White background for the message itself
  padding: 10,
  borderRadius: 5,
  borderWidth: 1,
  borderColor: 'lightgray',
},

messageText: {
  fontSize: 18,
  color: 'black',
  textAlign: 'left',
},

  label: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },

  profileContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
   borderColor: 'coral',
   marginVertical: 2,
 
    padding: 10,
  },
  input: {
    height: 40,
    borderColor: 'coral',
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 15,
    paddingLeft: 10,
    backgroundColor: 'white',
  },
 
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  placeholderText: {
    marginTop: 5,
    fontSize: 14,
    color: '#555',
  },
  imagePreview: {
    width: 200,
    height: 200,
    alignSelf: 'center',
    marginVertical: 10,
  },

  modalContent: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  background1: {
    width: '100%',
    height: '100%',
  },

  modalWrapper: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  modalContainer: {
    width: 380,
    height: 760,
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    elevation: 5,
    overflow: 'hidden',
  },
  
  scrollView: {
    flex: 1,
    width: '100%',
  },
  
  scrollContent: {
    paddingBottom: 20,
  },
  
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  //  marginBottom: 10,
  },
  modalBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },

  scrollContentt: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  modalTextt: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
  },
  modalText: {
    fontSize: 16,
    textAlign: 'left',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#ccc',
    paddingVertical: 10,
    alignItems: 'center',
    marginRight: 5,
    borderRadius: 5,
  },
  confirmButton: {
    flex: 1,
    backgroundColor: '#4CAF50',
    paddingVertical: 10,
    alignItems: 'center',
    marginLeft: 5,
    borderRadius: 5,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },

});

export default VendorPostItem ;
