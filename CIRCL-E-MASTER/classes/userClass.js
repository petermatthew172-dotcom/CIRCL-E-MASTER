import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';
import 'firebase/compat/database';

class User {
    #userId;
    #name;
    #email;
    #username;
    #address;
    #filename;
    #isVendor;
    #phoneNumber;
    #agreementSigned;


    constructor(userId, {

        email = '',
        name = '',
        username='',
        phoneNumber = '',
        address = ' ',
        filename = ' ',
        isVendor = false,
        agreementSigned = false

    } = {})

    {
        this.#userId = userId;
        this.#name = name;
        this.#phoneNumber = phoneNumber;
        this.#email = email;
        this.username = username;
        this.address = address;
        this.#filename = filename;
        this.#isVendor = isVendor;
        this.#agreementSigned = agreementSigned;

    }

    getUserInfo(){
        return {
            userId: this.#userId,
            name: this.#name,
            email: this.#email,
            username: this.#username,
            address: this.#address,
            filename: this.#filename,
            isVendor: this.#isVendor,
        };
    }

    async CreateUser(){
        const userRef = firebase.database().ref(`Users/${this.#userId}`)
        await userRef.set(this.getUserInfo());
    }




}

export default User;