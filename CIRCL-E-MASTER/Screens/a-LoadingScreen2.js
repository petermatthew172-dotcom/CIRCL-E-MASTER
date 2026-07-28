import React from "react";
import {useEffect, useState, useRef} from 'react';
import {View, Text,  Animated} from 'react-native';
import { ProgressBar, MD3Colors, TextInput } from 'react-native-animated-progress';
import PageHeader from '../Component/PageHeader';
import styles from '../Component/StyleSheet';


const LoadingScreen2 = ({navigation}) => {
    const logoTranslatex = useRef(new Animated.Value(0)).current;


     useEffect(() => {
            const delay = 2000;
    
            const timer = setTimeout(() => {
                navigation.navigate ('Welcome');
            }, delay);
    
    
            return () => clearTimeout(timer);
        }, [navigation]);
    


    return (
        <PageHeader title = "CIRCL-E LOADING" showHeaderImage = {false}>
            <Animated.Image
                style = {[styles.WelcomeLogo, { transform: [{translateX: logoTranslatex }] }]}
                source = { require('../assets/images/Logo1.png')}
                />

                <View >

                    <Text style = {{ marginBottom: 20}}>
                         Loading...
                    </Text>
                 </View>
                 
        </PageHeader>
    );
};

export default LoadingScreen2;