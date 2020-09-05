import * as firebase from 'firebase';

export default class ModelUser {

  validateEmail = (email): any => {
    return new Promise((resolve, reject) => {
      firebase.firestore().collection('users')
      .where('email', '==', email)
      .get().then(doc => {
        if(!doc.empty) {
          reject("E-posta adresi kullanılmaktadır.");
        } else {
          resolve();
        }
        
      }).catch(err => reject(err))
    })
  }
  updateProfile = (firstname, lastname, email): any => {
    return firebase.firestore().doc(`users/${firebase.auth().currentUser.uid}`)
        .update({
          firstname:  firstname,
          lastname:  lastname,
          email: email
        })

  }
}

// .then(r => {
//   console.log(r);
// }).finally(() => {
//   this.setState({showSpinner: false})
// }).catch(err => {
//   Alert.alert("Bir sorun oldu. Tekrar deneyin.")
//   this.setState({showSpinner: false})
// })