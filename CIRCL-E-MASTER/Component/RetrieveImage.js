import {ref, getDownloadURL} from "firebase/storage";
import {storage} from "../Screens/FirebaseConfig";
import { useEffect } from "react";



// retrive file name from database 




// retrive the image from firebase storage 
const retrieveImage = async (fileName, setImageUrl) => {
    try{

        const storageRef = ref(storage,  `VendorMedia/${fileName}`);

        const downloadURL = await getDownloadURL(storageRef);

        setImageUrl(downloadURL);

        console.log("Image URL:", downloadURL);
    }
    catch (error){
        console.error(" Error retrieving image:", error);
    }
    };

    export default retrieveImage;