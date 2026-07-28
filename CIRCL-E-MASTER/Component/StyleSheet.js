import { Background } from "@react-navigation/elements";
import { StyleSheet } from "react-native";




const styles = StyleSheet.create({


//-----------------------------------------------------------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------------------------------------------------------
// UI IMAGES STYLESHEET
//-----------------------------------------------------------------------------------------------------------------------------------------------

    background:{
        width: '100%',
        height: '100%',
    },


    WelcomeLogo:{
        width: 300,
        height:300,
        marginBottom: 20,
        borderRadius: 650,
    },

    HeaderLogo: {
        width:70,
        height:50,
        borderRadius:700,

    },

     logo: {
    width: 70,
    height: 50,
    borderRadius:700,
    
  },

  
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
 

//-----------------------------------------------------------------------------------------------------------------------------------------------





//-----------------------------------------------------------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------------------------------------------------------
// UI TEXT STYLESHEET
//-----------------------------------------------------------------------------------------------------------------------------------------------

boldText2:{
    fontWeight: "900",
    fontSize: 25,
    marginRight: 10,
    marginLeft: 10,
},

headerText: {
    fontWeight: '900',
    fontSize: 30,
    marginRight: 10,
    marginLeft: 10,
},

Textfield: {
    fontSize: 16,
    marginVertical: 4,
},

  title: {
      fontSize: 20,
      fontWeight: 'bold',
      marginBottom: 8,
    },


     loadingText: {
      fontSize: 16,
      color: 'gray',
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
    backgroundColor: "coral"
  },// put the zipcode next to this 



//-----------------------------------------------------------------------------------------------------------------------------------------------






//-----------------------------------------------------------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------------------------------------------------------
//UI LAYOUT STYLESHEET
//-----------------------------------------------------------------------------------------------------------------------------------------------
ReusableContainer:
{
    flex: 2,
    alignItems: 'center',
    borderRadius: 30,
    padding: 5,

},

 infoBox: {
      flex: 1,
      padding: 16,
      backgroundColor: 'peachpuff',
      borderRadius: 10,
      shadowColor: '#000',
      shadowOpacity: 0.1,
      shadowRadius: 5,
      elevation: 3,
      marginLeft: 4,
    },
   
    loadingText: {
      fontSize: 16,
      color: 'gray',
    },
  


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

 

  


  


 
 

  
 

    // for profile aand analytics boards

    card: {
      backgroundColor: 'coral',
      maxWidth: 400, // Prevent it from being too large
      minWidth: 500, // Ensure it’s not too small
      borderRadius: 20,
      width: '95%', // Resize width (adjust as needed)
    
      margin: 10, // Add some spacing around it
  },
  


    profileContainer: {
      flexDirection: "row",
      justifyContent: "space-between",
     
   
      padding: 10,
    },


    imageBox: {
      marginRight:12,
      alignItems: "center",
      justifyContent: "center",
      padding: 16,
      backgroundColor: "peachpuff",
      borderRadius: 10,
      height: 200, // Increased height for better visibility
      width: 160, // Increased width
    },

    infoBox: {
      flex: 1,
      padding: 2,
      backgroundColor: 'peachpuff',
      borderRadius: 10,
     
      
      marginRight:99,
      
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
  
headerContainer:{
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 0,
},

//-----------------------------------------------------------------------------------------------------------------------------------------------

})

export default styles;
