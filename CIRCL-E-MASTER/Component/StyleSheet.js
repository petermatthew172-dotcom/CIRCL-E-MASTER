import { Background } from "@react-navigation/elements";
import { StyleSheet } from "react-native";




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
  imageBox2:{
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

  card:{
    maxWidth: 380,
    borderRadius:4,
   //backgroundColor: "peachpuff",
    margin:0,
    width: 380,
    height: 50
  },

  card1: {
    backgroundColor: 'coral',
    maxWidth: 400, // Prevent it from being too large
    minWidth: 500, // Ensure it’s not too small
    borderRadius: 20,
    width: '95%', // Resize width (adjust as needed)
  
    margin: 10, // Add some spacing around it
    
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

headerText1: {
  fontSize: 20,
  fontWeight: 'bold',
  marginBottom: 10,
  color: 'darkorange',
},

headerText2: {
  fontWeight: "900",
  fontsize: 30,
  marginRight:10,
  marginLeft:10,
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

  //genHome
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
    color: "white",
    fontSize: 16,
    fontWeight: 'bold',
    backgroundColor: ' #011001'
  },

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
        width:50,
        height:50,
        borderRadius:700,

    },

 

  //genHome
  // donation button
  icon: {
    width: 100,  // Set the width and height of your icon
    height: 100,
    borderRadius: 0,
    resizeMode: 'contain', // Ensure the image fits within the container
  },
 

 //genHome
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

forgotPassword:{
  marginTop: 10,
  color: '#007BFF',
},

//genHome
boldText2:{
    fontWeight: "900",
    fontSize: 30,
    marginRight: 10,
    marginLeft: 0,
    color: " #011001"
    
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

// gen user home
  title1: {
      fontSize: 15,
      fontWeight: 'bold',
      color: " #011001"
    
    },


  
//GenHome
  boldText: {
    fontWeight: "600",
    fontSize: 15,
    marginRight: 0,
    marginLeft: 5,
   // color: 
  },// put the zipcode next to this 
 
  
  errorText:{
    color: 'red',
    marginBottom:10,
  },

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

itemCard:{
  padding: 15,
  backgroundColor:"#f9f9f9",
  marginVertical:5,
  borderRadius:8,
  shadowColor: '#98fb98',
  shadowOffset: {width:0, height: 2},
  shadowOpacity: 0.2,
  shadowRadius: 5,
  elevation: 3,
  marginRight: 10,
  marginBottom: 5,
  width: 140,
  height: 140
},

boxContainer:{
  flexDirection: "row",
  justifyContent: "space-between",
  width:"80%",
  marginBottom: 10,
  marginTop: 30,
},

uploadBox:
{
  width:120,
  height: 120,
  backgroundColor: "#f0f0f0",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: 10,
  borderWidth: 1,
  borderColor: "#ccc"
},

uploadedImage:{
  width: "100%",
  height: "100%",
  borderRadius: 10,
},


agreementBox:{
  width:120,
  height:120,
  backgroundColor: "peachpuff",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: 10,
  borderWidth: 1,
  borderColor: "#0077b6"
},

background:{
  width: "100%",
  height: "100%",
},

//gen homepage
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
   
    //genHome
    loadingText: {
      fontSize: 16,
      color: 'gray',
    },
  


  // container for logo and title

  //genHome, 

  container: {
    flex: 1,
    
  
    //alignItems: 'center',
   borderRadius:20,
   padding:3, // adds some space
   
  },
 
  container2: {
    flex: 1,
    
  
  alignItems: 'center',
   borderRadius:20,
   padding:5, // adds some space
   
  },
 
//genHome
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10, // Add margin to separate from other content
  },

  headerContainer1:{
    flex:1,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 0,
  },

 

  


  


 
 

  
 

    // for profile aand analytics boards

    ProfileCard: {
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

     

      marginRight:10,
      marginLeft: 2,
     
   
     // padding: 0,

     height: 150



    },

    //gen home container 2

    imageBox: {

      //marginRight:2,
      alignItems: "center",
      //justifyContent: "center", // to put in the center of the box
      //padding: 16,
      backgroundColor: "#98fb98",
      borderRadius: 0,
      height: 17, // Increased height for better visibility
      width: 375 // Increased width
    },

    imageBox1: {

      marginRight:2,
      alignItems: "center",
      justifyContent: "center",
      padding: 0,
      backgroundColor: "#98fb98",
      borderRadius: 0,
      height:30, // Increased height for better visibility
      width:65// Increased width
    },

    infoBox1 : {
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
    }
//-----------------------------------------------------------------------------------------------------------------------------------------------

})

export default styles;
