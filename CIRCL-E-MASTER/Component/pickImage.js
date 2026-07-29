import * as ImagePicker from "expo-image-picker";

async function pickImage({  isMultiple = false, position = null, setImages = null, setImage = null, setImageResult = null }) 
{ 
  
  let result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    allowsEditing: true,
    aspect: [3, 4],
    quality: 1,
  });

  console.log("in r",result)

  if (!result.canceled) {
    console.log("in result.canceled")
    if (isMultiple) {

      console.log("in multiple")
      // When position is provided, update the specific image in object format
      const imageUri = result.assets[0].uri;

      // Update state
      setImages((prev) => ({
        ...prev,
        [position]: imageUri,
      }));

      // Save image filename to Firebase
      const fileName = imageUri.split('/').pop();
      // saveImageToFirebase(donationId, position, fileName);
    } else {
      console.log("in single")
      // Default behavior when no position is provided
      setImage(result.assets[0].uri);
      setImageResult(result);
      // uploadImage && uploadImage(result.assets[0].uri);
      console.log("done single")
    }
  }
}

export default pickImage;
