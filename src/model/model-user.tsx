import * as firebase from 'firebase';

export default class ModelUser {

  /* Email valid */
  validateEmail = (email): any => {
    return new Promise((resolve, reject) => {
      firebase.firestore().collection('users')
      .where('email', '==', email)
      .get().then(doc => {
        if(!doc.empty) reject("E-posta adresi kullanılmaktadır.");
        resolve();
      }).catch(err => reject(err))
    })
  }

  /* Phone valid */
    validatePhone = (gsm): any => {
      return new Promise((resolve, reject) => {
        firebase.firestore().collection('users')
        .where('phone', '==', gsm)
        .get().then(doc => {
          if(!doc.empty) reject("Telefon numarası kullanılmaktadır.");
          resolve();
        }).catch(err => reject(err))
      })
    }
  /* Update User Profile  */
  updateProfile = (firstname, lastname, email): any => {
    return new Promise((resolve, reject) => {
      firebase.firestore().doc(`users/${firebase.auth().currentUser.uid}`)
      .update({
        firstname:  firstname,
        lastname:  lastname,
        email: email
      }).then(() => resolve())
    })
 

  }
}
