import { View, StatusBar, Text, TextInput, Button, StyleSheet,FlatList, ScrollView, Image, TouchableOpacity, ImageBackground, SafeAreaView} from 'react-native';

  //import firebase from 'firebase/app';
   //mport 'firebase/firestore';

import {Modal} from "react-native-web"
import React, {useState, useEffect} from 'react';
import styles from '../Component/StyleSheet';


import firebase from 'firebase/compat/app';
import "firebase/compat/auth"
import "firebase/compat/database"
import symbolicateStackTrace from 'react-native/Libraries/Core/Devtools/symbolicateStackTrace';



const CircleMarket = ({navigation}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedRecyclingItems, setSelectedRecyclingZItems] = useState(null);
  const [UserCartItems, setUserCartItems] = useState(null);
 // const UserCartItems =[];


  const cconlof = () => {
    console.log(UserCartItems)
  }





            

  useEffect(() =>  {
        const fetchDonations = async () => {
            try{
                const selectedRecyclingItemss = [];


                const RecyclingcategoryRef = firebase.database().ref('/MARKETPLACE ITEMS/ELECTRONIC/HP LAPTOPS');
                const Recyclesnapshot = await RecyclingcategoryRef.once ('value');

                console.log(Recyclesnapshot)

                if (Recyclesnapshot.exists())
                  {
                    Recyclesnapshot.forEach(childSnapshot => {
                        const RItems = childSnapshot.val();



                        selectedRecyclingItemss.push({
                            ...RItems,
                            ItemsID:childSnapshot.key,
                        });
                    });
                }

                setSelectedRecyclingZItems(selectedRecyclingItemss)

            } catch (error) {
                console.error('Error fetching donations:', error);
            }
        };

        fetchDonations();
    }, []

);



    return (
      <ScrollView>
         <View style = {styles.container}>


  <View style = {styles.headerContainer}  >
    <View style =  {{ flex: 1, flexDirection: 'row', alignItems: 'center'}}>
  
  <Text style = {styles.boldText2}>
         CIRCL-E MARKET 
        </Text>

        <TouchableOpacity onPress= {() => navigation.navigate("Your Cart", {UserCart: UserCartItems})} >
        <Image  
            source ={ require ("../assets/images/cart.png")}
            style ={[styles.HeaderLogo, {marginLeft:65}]}
          
            />
            </TouchableOpacity>

            </View>
     </View>

          <View style = {styles.imageBox}>

            <Text style = {styles.title1}> Trending on CIRCL-E </Text>
          
        </View>



           
             <View style = {styles.container2}>

     




<FlatList
       horizontal = {true}
       

     
        data = {selectedRecyclingItems}
        keyExtractor = {(item) => item.ItemsID}
        renderItem = {({item}) => (
          <TouchableOpacity
          style = {styles.itemCard}
          
          onPress={()  => {
            navigation.navigate("Item Details")
          }} >

             <View style = {styles.imageBox}>
              {

            <Image source ={{uri:item["ITEM PHOTO IDS "]}} style = {styles.profileImage}/>
             } 
             </View>

          <Text style = {styles.itemName}> { item.ItemsID} </Text>

          
          <TouchableOpacity
          style = {styles.imageBox}
          
          
        onPress={()  => {
            setUserCartItems([...UserCartItems, {ItemsID: item.ItemsID} ]);

            cconlof()
          }} >


          
        
          <Text style = {styles.itemName}> add to cart </Text>
          </TouchableOpacity>

          
          </TouchableOpacity>

          




        )}
        
/>  

        </View>




        <View style = {styles.imageBox}>

            <Text style = {styles.title1}> Newly Added On CIRCL-E </Text>
          
        </View>

                    <View style = {styles.container2}>

     

      {selectedRecyclingItems &&(
        <Modal
        visible = {modalVisible}
        transparent = {true}
        animationType = "slide"
       onRequestClose={()  => setModalVisible(false)} 
        >

          <View style = {styles.modalContainer}>
          <View style = {styles.modelContent}>
            <Text style = {styles.modelTitle}> Item Details </Text>

              <Text> Name: {selectedRecyclingItems.ItemsID} </Text>
        {/*      <Text>  Description: {selectedMarketPlace.description} </Text> */}
        {/*   <Text> Category: {selectedMarketPlace.category} </Text> */}


          
          </View>
          </View>
        </Modal>

      )}
<FlatList
        horizontal = {true}
        data = {selectedRecyclingItems}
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

            <Text style = {styles.title1}>Shop Suistainable Christmas Decorations </Text>
          
        </View>

                   <View style = {styles.container2}>

     

      {selectedRecyclingItems &&(
        <Modal
        visible = {modalVisible}
        transparent = {true}
        animationType = "slide"
       onRequestClose={()  => setModalVisible(false)} 
        >

          <View style = {styles.modalContainer}>
          <View style = {styles.modelContent}>
            <Text style = {styles.modelTitle}> Item Details </Text>

              <Text> Name: {selectedRecyclingItems.ItemsID} </Text>
        {/*      <Text>  Description: {selectedMarketPlace.description} </Text> */}
        {/*   <Text> Category: {selectedMarketPlace.category} </Text> */}


          
          </View>
          </View>
        </Modal>

      )}
<FlatList
        horizontal = {true}
        data = {selectedRecyclingItems}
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

            <Text style = {styles.title1}> CIRCL-E Categories </Text>
          
        </View>

                     <View style = {styles.container2}>

     

      {selectedRecyclingItems &&(
        <Modal
        visible = {modalVisible}
        transparent = {true}
        animationType = "slide"
       onRequestClose={()  => setModalVisible(false)} 
        >

          <View style = {styles.modalContainer}>
          <View style = {styles.modelContent}>
            <Text style = {styles.modelTitle}> Item Details </Text>

              <Text> Name: {selectedRecyclingItems.ItemsID} </Text>
        {/*      <Text>  Description: {selectedMarketPlace.description} </Text> */}
        {/*   <Text> Category: {selectedMarketPlace.category} </Text> */}


          
          </View>
          </View>
        </Modal>

      )}
<FlatList
        horizontal = {true}
        data = {selectedRecyclingItems}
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





    
    </View>
    </ScrollView>
    );

    console.log("this is inside user cart")
    console.log(UserCart);
};

export default CircleMarket;