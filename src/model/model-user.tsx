import * as firebase from 'firebase';

export default class ModelUser {


  /* Verifiy OTP */
  Verify = (code): any => {
    return new Promise((resolve, reject) => {

      firebase.firestore().collection('users').doc(firebase.auth().currentUser.uid).get()
      .then(snapshot => {
        if(snapshot.data().otp_no == code) {
          firebase.firestore().doc(`users/${firebase.auth().currentUser.uid}`).update({
            verificated: true,
            otp_no: null,
            otp_last_validity: null
          })
          .then(() => resolve(true))
          .catch(er => reject("Doğrulama hatası!"))
        } else {
          reject("Doğrulama kodu yanlış. Lütfen tekrar deneyin.")
        }
      }).catch((err) => {
        reject("Ups ! Hesabınıza erişilemedi. Lütfen tekrar deneyin.")
      })


      // firebase.firestore().doc(`users/${firebase.auth().currentUser.uid}`)
      // .update({
      //   firstname:  firstname,
      //   lastname:  lastname,
      //   email: email
      // }).then(() => resolve(true))

    })
  }


  /* SignUP  */
  SingUp = (email, password, firstname, lastname, gsm): any => {
    return new Promise((resolve, reject) => {
     return firebase.auth().createUserWithEmailAndPassword(email, password)
      .then((response) => {
        const user = {
          id: response.user.uid,
          email: email,
          firstname: firstname,
          lastname: lastname,
          phone: gsm,
          created_at: firebase.firestore.FieldValue.serverTimestamp(),
          last_login: firebase.firestore.FieldValue.serverTimestamp(),
          otp_no: this.GenerateOTP(),
          otp_last_validity: firebase.firestore.FieldValue.serverTimestamp(),
          photo: null,
          verificated: false
        };
        firebase.firestore().collection('users').doc(response.user.uid).set(user)
        .then((r) => resolve(user))
        
      }).catch((err) => reject(err))
    })    
  }

  /* Generate random OTP */
  GenerateOTP = () => {
    return Math.floor(Math.random() * 100000);
  }

  /* Update OTP  */

  /* Send OTP Message */
  sendOTP = (phone, otp_no): any => {
    const data = {'usercode': '8503467669', 'password': 'MERCKSAP651', 'gsmno':phone,'message': 'Davetlimsiniz dogrulama kodunuz: ' + otp_no , 'msgheader': '8503467669'};
    return new Promise((resolve, reject) => {
      fetch(`https://api.netgsm.com.tr/sms/send/get/?usercode=${encodeURIComponent(data.usercode)}&password=${encodeURIComponent(data.password)}&gsmno=${encodeURIComponent(data.gsmno)}&message=${encodeURIComponent(data.message)}&msgheader=${encodeURIComponent(data.msgheader)}`, {
        method: "GET"
      })
      .then((response) => resolve(response))
      .catch(err => {
        console.log(err, "CATCH")
        reject(err)
      });
    })
  }

  /* Email valid */
  validateEmail = (email): any => {
    return new Promise((resolve, reject) => {
      firebase.firestore().collection('users')
      .where('email', '==', email)
      .get().then(doc => {
        if(!doc.empty) reject("E-posta adresi kullanılmaktadır.");
        resolve(true);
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
          resolve(true);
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
      }).then(() => resolve(true))
    })
 

  }
}
