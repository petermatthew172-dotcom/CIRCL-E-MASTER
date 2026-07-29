
const handleIconPress = (screen, donationId = null, category = null) => {
  navigation.navigate(screen, {
    donationId: donationId,
    category: category
  });
};



export default handleIconPress;