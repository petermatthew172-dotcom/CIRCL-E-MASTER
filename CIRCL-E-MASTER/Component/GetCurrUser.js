 useEffect(() => {
    const user = firebase.auth().currentUser;
    if (user) {
        const userRef = firebase.database().ref ('')

        userRef.once ('value')
        .then(snapshot => {
            if (snapshot.exists ()){
                setCurrentUser(snapshot.val ())


            } else {
                setError ("User doesn't exist");
            }
        }).catch( error => setError (" Error fetching user data: " + error.message));
    } else {
        setError(""  );
          useEffect(() => {
        setUsercart (route.params);
    },[]);
    }
   }, []);