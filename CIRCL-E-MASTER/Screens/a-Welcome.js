import React from "react";
import { ScrollView } from "react-native";
import {View, Text, Image, TouchableOpacity} from 'react-native';
import PageHeader from '../Component/PageHeader';
import styles from '../Component/StyleSheet';

const LoginOptions = ({navigation}) => {
    return (
        <PageHeader title = " " showHeaderImage = {false}>
            <View style = {styles.ReusableContainer}>

                <View>
                    <Image
                        style = {styles.WelcomeLogo}
                        source = { require('../assets/images/Logo1.png')}
                        />
                </View>


            <View>
            <TouchableOpacity
                style={styles.button}
                onPress={() => navigation.navigate ('Login')}
                >

                    <Text style = {styles.buttonText}>Login</Text>

                    </TouchableOpacity>


                    <TouchableOpacity
                        style = {styles.button}
                        onPress={() => navigation.navigate('Create Account')}
                        >
                            <Text style = {styles.buttonText}>
                                Create Account
                            </Text>

                    </TouchableOpacity>

                    <TouchableOpacity
                        style = {styles.button}
                        onPress={() => navigation.navigate('CIRCL-E Homepage')}
                        >
                            <Text style = {styles.buttonText}>
                                Homepage
                            </Text>

                           

                    </TouchableOpacity>
            <TouchableOpacity
                style= {styles.button}
                onPress={() => navigation.navigate("Organization Home")}
                >
                    <Text style = {styles.buttonText}>
                                orghome
                    </Text>
                    </TouchableOpacity>


                    </View>
                    </View>

                    










        </PageHeader>
    );
};


export default LoginOptions;