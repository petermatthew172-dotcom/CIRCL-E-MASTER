import {View, Text, TextInput, Button, TouchableOpacity, Switch, Alert, Modal, Platform} from "react-native"

import { DefaultTheme } from "@react-navigation/native"

const sendVerificationEmail = (user) => {
    user.sendVerificationEmail().then(() =>
    {
        Alert.alert("Verification Email Sent", "Please check your email to verify your account.");

    }). catch((error) => {
        console.error("Error sending Verification email:", error);

    });


};

export default sendVerificationEmail;