//put the database that i am refrencing in here 

import react, {useState} from 'react';
import { Modal, TouchableOpacity, View, FlatList, StyleSheet} from 'react-native';
import CustomInput from './TextInput';
import styles from './StyleSheet';



const ModalDisplay = ( { data1, listdata = "", isModalVisible = false }) =>
    {     
        return(
                 <Modal visible={isModalVisible} transparent animationType = "slide">
                        <View style = {styles.modalBackground}>

                           <View style = { styles.modalContent}>

                            <FlatList

                            data = {data1}
                            keyExtractor={(item, index) => index.toString()}
                            renderItem={({ item}) => (
                                <TouchableOpacity
                                style = {styles.cancelButton}

                                onPress={() => 
                                {
                                    listdata = item
                                    isModalVisible (!isModalVisible)


                                }}>

                                    <Text style = {styles.buttonText}>
                                        {item}
                                    </Text>
                                </TouchableOpacity>
                            )} /> 

                            <TouchableOpacity style = { styles.cancelButton}

                            onPress={() =>   isModalVisible (!isModalVisible)}>

                                <Text style = { styles.buttonText} >
                                    Close
                                </Text>
                            </TouchableOpacity>

                           </View>
                        </View>



                    </Modal>
        );
    };


    export default ModalDisplay;

