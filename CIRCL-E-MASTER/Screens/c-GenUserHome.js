import {View, StatusBar, Text, TextInput, Button, StyleSheet, FlatList, ScrollView, Image, TouchableOpacity,ImageBackground, SafeAreaView} from "react-native";
import React, {useState, useEffect} from 'react'
import styles from "../Component/StyleSheet";


//-----------------------------------
//firebase
//-----------------------------------------

import firebase from 'firebase/compat/app'
import 'firebase/compat/auth';
import 'firebase/compat/database'
import {storage} from "./FirebaseConfig"



//-----------------------------------
//Screen imports
//-----------------------------------

import GeneralUserProfile from "./d-GenUserProfile";
import handleIconPress from "../Component/handleIconPress";
import { Modal } from "react-native-web";



const GeneralUserHome = ({navigation}) => {

const [currentUser, setCurrentUser] = useState(null);
const[error, setError] = useState(null);
const [imageUrl, setImageUrl] = useState(null);
const [modalVisible, setModalVisible] = useState(true);
const [selectedMarketPlace, setSelectedMarketPlace] = useState(null);
const [selectedRecyclingItems, setSelectedRecyclingZItems] = useState(null);





useEffect(() => {
  const fetchDonations = async () => {
    try{ 
      console.log("running fetch donations")
      const categories = []
      const MarketPlaceDataDetails =[];
      const selectedRecyclingItems = [];


     // for (let category of categories)
      
        const MarketcategoryRef = firebase.database().ref('/ITEMS/STATIONARY/BOOK/AUTHORED BOOKS');
        const RecyclingcategoryRef = firebase.database().ref('/ITEMS/ELECTRONIC/LAPTOP');
        console.log(MarketcategoryRef)
        console.log(RecyclingcategoryRef)


        const Marketsnapshot = await MarketcategoryRef.once('value');
        const Recyclesnapshot = await RecyclingcategoryRef.once ('value');
        
        console.log(Marketsnapshot)
        console.log(Recyclesnapshot)




        if (Marketsnapshot.exists()) {
          Marketsnapshot.forEach(childSnapshot => {

            const MItems = childSnapshot.val();



            MarketPlaceDataDetails.push({
              ...MItems,
              ItemsID: childSnapshot.key,
              
            });


          });
        }

        if (Recyclesnapshot.exists()) {
          Recyclesnapshot.forEach(childSnapshot => {

            const RItems = childSnapshot.val();



            selectedRecyclingItems.push({
              ...RItems,
              ItemsID: childSnapshot.key,
              
            });

            


          });
        }
      

      console.log("this is marketplace details");
      console.log(MarketPlaceDataDetails);

      console.log("this is Recycling item details");
      console.log(selectedRecyclingItems);

      setSelectedMarketPlace(MarketPlaceDataDetails);
      setSelectedRecyclingZItems(selectedRecyclingItems);

       console.log("this is marketplace details 222222222222");
      console.log(selectedMarketPlace);
 console.log("this is marketplace details 333333333333");
      console.log(selectedRecyclingItems);



    } catch (error){
  console.error('Error fetching donations:', error);

  }
};



fetchDonations();
}, []);



return(
  <ScrollView>

    <View style = {styles.container}>
      <View style = {styles.headerContainer}>
      <View style =  {{ flex: 1, flexDirection: 'row', alignItems: 'center'}}>

 <TouchableOpacity       
onPress = {() => navigation.navigate("Personalization Checklist")}>

        <Image 
        source = {require ('../assets/images/Logo1.png')}
        style = {[styles.HeaderLogo]}
        />
      

       

        </TouchableOpacity>

         <Text style = {styles.boldText}>
                 Find your ECO-Rating Score
        </Text>

<TouchableOpacity
    onPress={() => navigation.navigate("Profile")}>
          <Image 
        source = {require ('../assets/images/pfpic.jpg')}
        style = {[styles.HeaderLogo, {marginLeft:50 } ]}
       //esizeMode = "contain"
        />
</TouchableOpacity>

      </View>



    </View>

{/*      header container end done here  */}





{/* genHome container 2 */}


 <View style = {styles.container}>
  <Text style = {styles.boldText2}>
          CIRCL-E Market-Place
        </Text>
     

          <View style = {styles.imageBox}>

            <Text style = {styles.title1}> Trending on CIRCL-E </Text>
          
        </View>



           
             <View style = {styles.container2}>

      <Text style = {styles.boldtext2} >
        Market Place Items
      </Text> 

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
        data = {selectedRecyclingItems}
        keyExtractor = {(item) => item.ItemsID}
        renderItem = {({item}) => (
          <TouchableOpacity
          style = {styles.itemCard}
          onPress={()  => {
            setSelectedRecyclingZItems(item);
            setModalVisible(true);
          }} >

          <Text style = {styles.ItemsID}>  item.ItemsID </Text>
          </TouchableOpacity>
        )}
/>
      


    
            

        </View>





        <View style = {styles.imageBox}>

            <Text style = {styles.title1}> Newly Added On CIRCL-E </Text>
          
        </View>

         <View style = {styles.profileContainer}> 
        </View>


        <View style = {styles.imageBox}>

            <Text style = {styles.title1}>Shop Suistainable Christmas Decorations </Text>
          
        </View>

         <View style = {styles.profileContainer}> 
        </View>

   <View style = {styles.imageBox}>

            <Text style = {styles.title1}> CIRCL-E Categories </Text>
          
        </View>

         <View style = {styles.profileContainer}> 
        </View>





    
    </View>








    <View style = {styles.container, {marginTop:0}}>

      <Text style = {styles.boldtext2} >
        Market Place Items
      </Text> 
      

      {selectedMarketPlace &&(
        <Modal
        visible = {modalVisible}
        transparent = {true}
        animationType = "slide"
        onRequestClose={() => setModalVisiblele(false)}
        >

          <View style = {styles.modalContainer}>
          <View style = {styles.modelContent}>
            <Text style = {styles.modelTitle}> Item Details </Text>

              <Text> Name: {selectedMarketPlace.name} </Text>
              <Text>  Description: {selectedMarketPlace.description} </Text>
           <Text> Category: {selectedMarketPlace.category} </Text>


           <TouchableOpacity
            styles = {styles.closeButton}
            onPress = {() => setModalVisible(false)}
            >
              <Text style = {styles.closeButtonText} >Close </Text>
            </TouchableOpacity>
          </View>
          </View>
        </Modal>
      )}


    </View>

<View>
 <Text style = {styles.boldText2,  {marginTop:240}}>
       

           Suistainable Living
        </Text>
</View>

 <View style = {styles.container}>
      <View style = {styles.card}>

        <View style = {styles.profileContainer}>


         

          <View style = {styles.imageBox}>

            <Text style = {styles.title1}> hello </Text>
          


          </View>
        </View>







      </View>
    </View>
    


      <View style = {styles.container}>

      <Text style = {styles.boldtext2, {marginTop:240}} >
        Market Place Items
      </Text> 

      {selectedMarketPlace &&(
        <Modal
        visible = {modalVisible}
        transparent = {true}
        animationType = "slide"
        onRequestClose={() => setModalVisiblele(false)}
        >

          <View style = {styles.modalContainer}>
          <View style = {styles.modelContent}>
            <Text style = {styles.modelTitle}> Item Details </Text>

              <Text> Name: {selectedMarketPlace.name} </Text>
              <Text>  Description: {selectedMarketPlace.description} </Text>
           <Text> Category: {selectedMarketPlace.category} </Text>


           <TouchableOpacity
            styles = {styles.closeButton}
            onPress = {() => setModalVisible(false)}
            >
              <Text style = {styles.closeButtonsonTExt} >Close </Text>
            </TouchableOpacity>
          </View>
          </View>
        </Modal>
      )}


    </View>
    </View>


  </ScrollView>
)








}
export default GeneralUserHome;