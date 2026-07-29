import React from "react";
import {TextInput} from 'react-native'


const CustomInput = ({value, setValue, placeholder, secureTextEntry = false, style}) =>{
    return(
        <TextInput
        style= {style}
        placeholder={placeholder}
        value = {value}
        onChange={setValue}
        secureTextEntry= {secureTextEntry}
        placeholderTextColor="#888"
        />
    );
};

export default CustomInput;