import {ref, getDownloadURL} from "firebase/storage";
import {storage} from "../Screens/FirebaseConfig";


const retrieveImage = async (fileName, setImageUrl) => {
    try{

        const storageRef = ref(storage, 'VendorItem/${fileName}');

        const downloadURL = await getDownloadURL(storageRef);

        setImageUrl(downloadURL);

        console.log("Image URL:", downloadURL);
    }
    catch (error){
        console.error(" Error retrieving image:", error);
    }
    };

    export default retrieveImage;