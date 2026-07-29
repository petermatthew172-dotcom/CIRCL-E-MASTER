import { uploadBytesResumable, getDownloadURL } from "firebase/storage";
import { ref } from "firebase/storage";
import {  storage } from "../Screens/FirebaseConfig.js"

async function uploadImage(uri, fileType, storageRef) {
    console.log("uploading");
    const response = await fetch(uri);
    console.log("response", response);

    const blob = await response.blob();
    console.log("blob", blob);

    console.log("storage object:", storage);
    if (!storage) {
      console.error("Firebase Storage is not initialized!");
      return;
    }

    //const storageRef = ref(storage);
   // const storageRef = ref(storage, `stuff/${new Date().getTime()}.png`);
    console.log("ref", storageRef);
    console.log("Storage Bucket URL:", storageRef._location.bucket);
    console.log("Storage Path:", storageRef._location.path_);
    
    const uploadTask = uploadBytesResumable(storageRef, blob);
    console.log("Storage Bucket URL:", storageRef._location.bucket);
    console.log("Storage Path:", storageRef._location.path_);


    console.log("bytes", uploadTask);
    
    // listen for events
    uploadTask.on(
      "state_changed",
      (snapshot) => {
        const progress =
          (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        console.log("Upload is " + progress + "% done");
        setProgress(progress.toFixed());
      },
      (error) => {
        // handle error
      },
      () => {
        getDownloadURL(uploadTask.snapshot.ref).then(async (downloadURL) => {
          console.log("File available at", downloadURL);
           // Log before updating state
           setFileName(storageRef.name);
    console.log("Uploaded file name:", storageRef.name);

       
        });
      }
    );
  }


export default uploadImage;
