import React from "react";
import { SafeAreaView, ScrollView, View, Text, Image, ImageBackground}  from "react-native";
import styles from './StyleSheet'; 


const PageHeader = ({ children, title = "PROMOTING SUSTAINABILITY", showHeaderImage = true, showAddress= false, currentUserr}) => {
return(
    <SafeAreaView style = {{flex: 1}}>
        <ImageBackground
            source = { require('../assets/images/background.jpg')}
            style = {styles.background}
            >
                <ScrollView>
                    <View style = {[styles.ReusablContainer]}>
                        <View style = {styles.headerContainer}>
                            {showHeaderImage && (
                                <Image
                                    source ={{uri: 'assets:/Logo1.png'}}
                                    style = {styles.HeaderLogo}
                                    resizeMethod="contain"
                                    />

                            )}

                            <Text style = {styles.title}>
                                {title}
                            </Text>

                            {
                                showAddress && (
                                    currentUserr ? (
                                        <Text style = {[styles.Textfield, {marginLeft: 18, flexWrap: 'wrap', width: '60%', color: 'white' }]}>
                                            Donating to: {currentUserr.name}
                                        </Text>
            
                                    ) : (

                                        <Text style = {[styles.Textfield, {marginLeft: 18, flexWrap: 'wrap', width: '60%', color: 'white' }]}>
                                            Loading...
                                        </Text>
                                    )
                                )}

                                </View>

                                {children}





                    </View>
                </ScrollView>
            

         </ImageBackground>
    </SafeAreaView>
);




};


export default PageHeader;




