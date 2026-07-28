//App.js
 // <Stack.Screen name = ""  component = {} />

//--------------------------------------------------------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------------------------------------------------------
//APP IMPORTS 
//---------------------------------------------------------------------------------------------------------------------
//DEPENDENCY IMPORTS 
//--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
import {NavigationContainer} from '@react-navigation/native';
import {BottomTabBar, createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import React, {useEffect, useRef, useState} from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
//import {createStackNavigator} from ' @react-navigation/stack';
//import { createStaticNavigation } from '@react-navigation/native';
import {Ionicons} from '@expo/vector-icons';


//-------------------------------------------------------------------------------------------------------------------------------------------------------
//SCREEN IMPORTS 
//-----------------------------------------------------------------------------------------------------------------------------------------------------------
import Welcome from './Screens/a-Welcome';
//import HomeScreen from './Screens/HomeScreen';
//import LoadingScreen from './Screens/LoadingScreen';
import CreateAccount from './Screens/a-CreateAccount';
import LoadingScreen2 from './Screens/a-LoadingScreen2';
import Login from './Screens/a-Loginscreen';
import UserCheckList from './Screens/b-UserChecklist';
import OrganizationHome from './Screens/c- OrgHome';
import GeneralUserHome from './Screens/c-GenUserHome';
import GeneralUserProfile from './Screens/d-GenUserProfile';
import OrganizationProfile from './Screens/d-OrganizationProfile';
import CheckoutConfirmation from './Screens/e-CheckoutConfirm';
import CircleCart from './Screens/e-CircleCart';
import CircleMarket from './Screens/e-CircleMarket';
import MarketCheckout from './Screens/e-MarketCheckout';
import MarketFavorite from './Screens/e-MarketFavorite';
import CircleRecycle from './Screens/f-CircleRecycle';
import CircleReduse from './Screens/f-CircleReduse';
import CircleReuse from './Screens/f-CircleReuse';
import CirclePartner from './Screens/g-CirclePartners';
import Circle3r from './Screens/f-Circle3rPage';
import VendorCreateAccount from './Screens/Va-vendorCreateAccout';
import VendorApproval from './Screens/Va-VendorApproval';
import VendorAnalytics from './Screens/Vc-VendorAnalytics';
import VendorEditItem from './Screens/Vd-VendorEditItem';
import VendorItemRejected from './Screens/Vb-VendorItemrejected';
import VendorMoreInfo from './Screens/Vb-ItemMoreinfor';
import VendorViewAccount from './Screens/Vd-VendorViewAccount';
import ItemApproved from './Screens/Vb-ItemApproved';
import VendorPostItem from './Screens/Vb-VendorPostItem';






//-------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------------------------------------------------------









//--------------------------------------------------------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------------------------------------------------------
//DATABASE INITIALIZATION
//--------------------------------------------------------------------------------------------------------------------------------------------------------------
//CLOUDINARY INITIALIZATION
//--------------------------------------------------------------------------------------------------------------------------------------------------------------
//FIREBASE INITIALIATION
//--------------------------------------------------------------------------------------------------------------------------------------------------------------
//ALGOLIA SEARCH INITIALIZATION
//--------------------------------------------------------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------------------------------------------------------








//--------------------------------------------------------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------------------------------------------------------
//App Router initialization 
//--------------------------------------------------------------------------------------------------------------------------------------------------------------
//nst Stack = createStackNavigator();

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

    
    const BottomTabNavigator = () => (
        <Tab.Navigator
            screenOptions ={({route}) => ({
                tabBarIcon: ({focused, color,size}) => {
                    let iconName;
                    if (route.name=== 'HomeScreen')
                       { iconName = focused ? 'home':'home-outline';}

                    else if (route.name === 'Settings') {
                        iconName = focused ? 'chatbox' : 'chatbox-sharp';
                    }
                    else if (route.name === "CIRCL-E Market")
                        iconName = focused ? 'chatbox' : 'chatbox-sharp';
                    else if (route.name === "CIRCL-E 3rs")
                        iconName = focused ? 'chatbox' : 'chatbox-sharp';
                    else if (route.name === "CIRCL-E Partners")
                        iconName = focused ? 'chatbox' : 'chatbox-sharp';

                    return <Ionicons name= {iconName} size = {size} color = {color }/>; 
                },
                 tabBarActiveTintColor:'tomato',
                 tabBarInactiveTintColor: 'gray',
                 tabBarStyle: [{display:'flex'},null],



           })}
    >
         <Tab.Screen name = "HomeScreen"component={GeneralUserHome} />
        <Tab.Screen name = "Settings" component={Welcome} />
        <Tab.Screen name = "CIRCL-E Market" component={CircleMarket} />
        <Tab.Screen name = "CIRCL-E 3rs" component={Circle3r} />
        <Tab.Screen name = "Circle Partners" component={CirclePartner} />
        </Tab.Navigator>

);

export default function App() {

//Firebase User Authentication
//--------------------------------------------------------------------------------------------------------------------------------------------------------------
    const [userType, setUserType] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUserType = async () => {
            const currentUser = firebase.auth().currentUser;

            if(currentUser){
                try{
                    const snapshot = await firebase
                        .database()
                        .ref('Users/${currentUser.uid}')
                        .once('value');

                    const userData = snapshot.val();
                    if (userData?.isOrganization){
                        setUserType('Organization')
                    }

                    else {
                        setUserType('GeneralUser');
                    }

                } catch (error) {
                    console.error('Error fetching user role:', error);
                }
            }
            setLoading(false);
        };

        fetchUserType();






    }, []);
    

    
//  if (loading) return null;
//--------------------------------------------------------------------------------------------------------------------------------------------------------------
//Bottom Navigator 
//--------------------------------------------------------------------------------------------------------------------------------------------------------------



//--------------------------------------------------------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------------------------------------------------------




//--------------------------------------------------------------------------------------------------------------------------------------------------------------
//Return Navigation Stack
//--------------------------------------------------------------------------------------------------------------------------------------------------------------



return(

    <NavigationContainer>
        <Stack.Navigator initialRouteName= "LoadingScreen">
            <Stack.Screen name = "LoadingScreen" component = {LoadingScreen2} options = {{title: 'Loading'}}/>
            <Stack.Screen name = "CIRCL-E Homepage" options ={{headerShown: false}} component = {BottomTabNavigator}/>
            <Stack.Screen name= "Welcome" component = {Welcome} options = {{title: 'Welcome'}} />
            <Stack.Screen name = "Create Account"  component = {CreateAccount} />
            <Stack.Screen name = "Login"  component = {Login} />
            <Stack.Screen name = "Personalization Checklist"  component = {UserCheckList} />
            <Stack.Screen name = "Organization Home"  component = {OrganizationHome} />
            <Stack.Screen name = "Profile"  component = {GeneralUserProfile} />
            <Stack.Screen name = "Organization Profile"  component = {OrganizationProfile} />
            <Stack.Screen name = "Order Confirmation "  component = {CheckoutConfirmation} />
            <Stack.Screen name = "Your Cart"  component = {CircleCart} />
            <Stack.Screen name = "CIRCL-E Market Place "  component = {CircleMarket} />
            <Stack.Screen name = "Checkout"  component = {MarketCheckout} />
            <Stack.Screen name = "Your Favorite "  component = {MarketFavorite} />
            <Stack.Screen name = "Circle 3rs" component={Circle3r} />
            <Stack.Screen name = "Recycle on CIRCL-E"  component = {CircleRecycle} />
            <Stack.Screen name = "Reduse with CIRCL-E"  component = {CircleReduse} />
            <Stack.Screen name = "Recycle and Earn on CIRCL-E"  component = {CircleRecycle} />
            <Stack.Screen name = "Explore CIRCL-E Partners"  component = {CirclePartner} />
            <Stack.Screen name = " Create a Vendor Account"  component = {VendorCreateAccount} />
            <Stack.Screen name = "Item Approval "  component = {ItemApproved} />
            <Stack.Screen name = "Item Rejected"  component = { VendorItemRejected} />
            <Stack.Screen name = "Item Awaiting Approval"  component = { VendorMoreInfo} />
            <Stack.Screen name = "More Info on Your Bussiness"  component = {VendorApproval } />
            <Stack.Screen name = " Vendor Analytics"  component = { VendorAnalytics} />
            <Stack.Screen name = "Edit Your Items"  component = {VendorEditItem} />
            <Stack.Screen name = "Peek at your Account"  component = {VendorViewAccount} />
            <Stack.Screen name = "Post An Item"  component = {VendorPostItem} />
            
        </Stack.Navigator>
        </NavigationContainer>








);


}


//--------------------------------------------------------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------------------------------------------------------
