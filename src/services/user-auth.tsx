import * as firebase from 'firebase';

export default class userAuth {

  /* Verifiy OTP */
  Verify = (code): any => {
    return new Promise((resolve, reject) => {

      firebase.firestore().collection('users').doc(firebase.auth().currentUser.uid).get()
      .then(snapshot => {
        const current_date = firebase.firestore.Timestamp.now().toDate();
        const last_verification_date = snapshot.data().otp_last_validity.toDate();

        if(current_date > last_verification_date) {
          reject("Doğrulama kodu zaman aşımına uğradı.")
          return;
        }

        if(snapshot.data().otp_no == code) {
          firebase.firestore().doc(`users/${firebase.auth().currentUser.uid}`).update({
            verificated: true,
            otp_no: null,
            otp_last_validity: null
          })
          .then(() => resolve(true))
          .catch(er => {
            reject("Doğrulama hatası!")
            return;
          })
        } else {
          reject("Doğrulama kodu yanlış. Lütfen tekrar deneyin.")
          return;
        }
      }).catch((err) => {
        reject("Ups ! Hesabınıza erişilemedi. Lütfen tekrar deneyin.")
        return;
      })
    })
  }

  /* LogOut */
  LogOut = (): any => {
    return firebase.auth().signOut()
  }
  /* SignUP  */
  SingUp = (email, password, firstname, lastname, gsm): any => {
    const last_valid_time = firebase.firestore.Timestamp.now().toDate();
    last_valid_time.setMinutes(last_valid_time.getMinutes() + 4);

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
          otp_last_validity: last_valid_time,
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

  /* Change Phone Number */
  changePhone = (phone): any => {
    return new Promise((resolve, reject) => {
      this.validatePhone(phone).then(() => {
      firebase.firestore().doc(`users/${firebase.auth().currentUser.uid}`)
      .update({'phone': phone })
      .then(() => this.reSendOTP())
      .then(() => resolve(true))
      .catch(err => reject(err)) 
      }).catch(err => {
        reject(err);
        return;
      })

    })
    
  }

  /* Change Password */
  changePass = (current_password, newPass): any => {
    return  firebase.auth().currentUser.updatePassword(newPass)
  }

  /* Update OTP  */
  reSendOTP = (): any => {
    return new Promise((resolve, reject) => {
      firebase.firestore().collection('users').doc(firebase.auth().currentUser.uid).get()
      .then(snapshot => {
        const serverDateTime = firebase.firestore.Timestamp.now().toDate();
        const lastValidityDate = new Date(snapshot.data().otp_last_validity.seconds * 1000)
        if(lastValidityDate > serverDateTime) {
          reject("Lütfen bir süre bekleyin ve tekrar deneyin.");
          return;
        }
   
        serverDateTime.setMinutes(serverDateTime.getMinutes() + 4);
        
        const otp_no = this.GenerateOTP();
     
        this.sendOTP(snapshot.data().phone, otp_no).then(() => {
          firebase.firestore().doc(`users/${firebase.auth().currentUser.uid}`)
          .update({
            otp_no: otp_no,
            verificated: false,
            otp_last_validity: serverDateTime
          }).catch(() => {
            reject("Bilgileriniz güncellenemedi.");
            return;
          })
        }).then(() => resolve(true)).catch(err => {
          reject(err);
        })
      })
    })
  }


  /* Send OTP Message */
  sendOTP = (phone, otp_no): any => {
    const data = {'usercode': '8503467669', 'password': 'MERCKSAP651', 'gsmno':phone,'message': 'Davetlimsiniz dogrulama kodunuz: ' + otp_no , 'msgheader': '8503467669'};
    return new Promise((resolve, reject) => {
      fetch(`https://api.netgsm.com.tr/sms/send/get/?usercode=${encodeURIComponent(data.usercode)}&password=${encodeURIComponent(data.password)}&gsmno=${encodeURIComponent(data.gsmno)}&message=${encodeURIComponent(data.message)}&msgheader=${encodeURIComponent(data.msgheader)}`, {
        method: "GET"
      })
      .then((response) => resolve(response))
      .catch(err => {
        reject("Doğrulama kodu iletilemedi!")
      });
    })
  }

  /* Email valid */
  validateEmail = (email): any => {
    return new Promise((resolve, reject) => {
      if(firebase.auth().currentUser && firebase.auth().currentUser.email == email) {
        resolve(true);
      } else {
        firebase.firestore().collection('users')
        .where('email', '==', email)
        .get().then(doc => {
          if(!doc.empty) reject("E-posta adresi kullanılmaktadır.");
          resolve(true);
        }).catch(err => reject(err))
      }
      resolve(true)
    })
  }

  /* Phone valid */
    validatePhone = (gsm): any => {
      return new Promise((resolve, reject) => {
        firebase.firestore().collection('users')
        .where('phone', '==', gsm)
        .get().then(doc => {
          if(!doc.empty){
            reject("Telefon numarası kullanılmaktadır.");
          } else {
            resolve(true);
          }
          
        }).catch(err => reject(err))
      })
    }

  /* Update User Profile  */
  updateProfile = (firstname, lastname, email): any => {
    return new Promise((resolve, reject) => {
      let profile_data = {
        firstname:  firstname,
        lastname:  lastname,
      }
      // If email changed 
      if(firebase.auth().currentUser.email != email) {
        Object.assign(profile_data, {
          email: email
        })
      }
      firebase.auth().currentUser.updateEmail(email)
      .then(() => {
        firebase.firestore().doc(`users/${firebase.auth().currentUser.uid}`)
        .update(profile_data).then(() => resolve(true))
      }).catch((err) => {
        reject('Bilgileriniz güncellenemedi. Tekrar deneyin.')
      })
      
    })
  }
}
