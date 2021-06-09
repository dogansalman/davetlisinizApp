import * as firebase from 'firebase';
import { userModel } from '../model/user-model';
import * as Notifications from 'expo-notifications';

import * as GoogleSignIn from 'expo-google-sign-in';
import * as Facebook from 'expo-facebook';
import Constants from 'expo-constants';
import {uploadImage} from '../services/storage';
import * as Crypto from 'expo-crypto';
import * as AppleAuthentication from 'expo-apple-authentication';


const userConverter = {
  toFirestore: function (u) {
    return {
      firstname: u.firstname,
      lastname: u.lastname,
      photo: u.photo,
      email: u.email,
      phone: u.phone,
      verificated: u.verificated
    }

  },
  fromFirestore: function (snapshot, options) {
    /* Burada veri derlenirken belki bir işlem yapabiliriz. 
    */
    const data = snapshot.data(options);
    return new userModel(
      data.firstname,
      data.lastname,
      data.photo,
      data.email,
      data.phone,
      data.verificated,
      data.id,
      data.public_to_invitation
    )
  }
}

/* Next available otp sms send time */
const nextAvailableOPTDate = (minute= 4) => {
  const last_valid_time = firebase.default.firestore.Timestamp.now().toDate();
  last_valid_time.setMinutes(last_valid_time.getMinutes() + minute);
  return last_valid_time;
}

/* Observe authenticated user profile detail */
export const observeUserProfile = () => {
  return firebase.default.firestore().collection('users').doc(firebase.default.auth().currentUser.uid).withConverter(userConverter);
}


/* Add notification to collection */
export const addNotification = async (message, title, userId, data = null) => {
  return await firebase.default.firestore().collection('users').doc(userId).collection('notifications').doc().set({
      title: title,
      message: message,
      date: firebase.default.firestore.FieldValue.serverTimestamp(),
      data: data,
      viewed: false
  })
}

/* Get user  */
export const getUser = async (userId) => {
  const user =  await firebase.default.firestore().collection('users').doc(userId).withConverter(userConverter).get();
  return user.data();
}

/* Get user async */
export const getUserAysnc =(userId) => {
  return firebase.default.firestore().collection('users').doc(userId).withConverter(userConverter).get();
}

/* Async notifications */
export async function  getUserNotification() {
  const notifications = [];
  const snapshot = firebase.default.firestore().collection(`users/${firebase.default.auth().currentUser.uid}/notifications`).orderBy('date', 'desc').get();
  (await snapshot).docs.forEach(f => { 
    const notifiy = f.data();
    notifications.push(Object.assign(notifiy, {'id': f.id}))
    // set viewed 
    f.ref.update({viewed: true})

   })
  return notifications;
}

/* Delete notifications */
export const  deleteNotifications = async (notifications) => {
  const delPromises = [];
  if(!notifications) return;
  notifications.forEach(n => {
    delPromises.push(firebase.default.firestore().collection(`users/${firebase.default.auth().currentUser.uid}/notifications`).doc(n).delete());
  })
  return await Promise.all(delPromises)

}

export const logOut = () => {
  return firebase.default.auth().signOut()
}

export const SingUp = (email, password, firstname, lastname, gsm): any => {
  const last_valid_time = firebase.default.firestore.Timestamp.now().toDate();
  last_valid_time.setMinutes(last_valid_time.getMinutes() + 4);
  

  return new Promise((resolve, reject) => {
    return firebase.default.auth().createUserWithEmailAndPassword(email, password)
      .then((response) => {

        Notifications.getDevicePushTokenAsync().then(t => {  
          const token = t.data;
          const user = {
            id: response.user.uid,
            email: email,
            firstname: firstname,
            lastname: lastname,
            phone: gsm,
            created_at: firebase.default.firestore.FieldValue.serverTimestamp(),
            last_login: firebase.default.firestore.FieldValue.serverTimestamp(),
            otp_no: GenerateOTP(),
            otp_last_validity: last_valid_time,
            photo: null,
            verificated: false,
            public_to_invitation: false,
            token: token
          };

          firebase.default.firestore().collection('users').doc(response.user.uid).set(user)
          .then(() => resolve(user))
        })
      }).catch((err) => reject(err))
  })
}

export const Verify = (code): any => {
  return new Promise((resolve, reject) => {

    firebase.default.firestore().collection('users').doc(firebase.default.auth().currentUser.uid).get()
      .then(snapshot => {
        const current_date = firebase.default.firestore.Timestamp.now().toDate();
        const last_verification_date = snapshot.data().otp_last_validity.toDate();

        if (current_date > last_verification_date) {
          reject("Doğrulama kodu zaman aşımına uğradı.")
          return;
        }

        if (snapshot.data().otp_no == code) {
          firebase.default.firestore().doc(`users/${firebase.default.auth().currentUser.uid}`).update({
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

/* Generate random OTP */
export const GenerateOTP = () => {
  return Math.floor(Math.random() * 100000);
}

/* Change Phone Number */
export const changePhone = (phone): any => {
  return new Promise((resolve, reject) => {
    validatePhone(phone).then(() => {
      firebase.default.firestore().doc(`users/${firebase.default.auth().currentUser.uid}`)
        .update({ 'phone': phone })
        .then(() => reSendOTP())
        .then(() => resolve(true))
        .catch(err => reject(err))
    }).catch(err => {
      reject(err);
      return;
    })

  })

}

/* Change Password */
export const changePass = (current_password, newPass): any => {
  return firebase.default.auth().currentUser.updatePassword(newPass)
}

/* Update OTP  */
export const reSendOTP = async () => {
  return await new Promise((resolve, reject) => {
    firebase.default.firestore().collection('users').doc(firebase.default.auth().currentUser.uid).get()
      .then(snapshot => {
        const serverDateTime = firebase.default.firestore.Timestamp.now().toDate();

        /* Telefon dogrulandiginde last_validity null olacagi icin kontrol pas geciliyor. */
        if(snapshot.data().otp_last_validity) {
          const lastValidityDate = new Date(snapshot.data().otp_last_validity.seconds * 1000)
          if (lastValidityDate > serverDateTime) {
            reject("Lütfen bir süre bekleyin ve tekrar deneyin.");
            return;
          }
        }
        
        serverDateTime.setMinutes(serverDateTime.getMinutes() + 4);

        const otp_no = GenerateOTP();

        sendOTP(snapshot.data().phone, otp_no).then(() => {
          firebase.default.firestore().doc(`users/${firebase.default.auth().currentUser.uid}`)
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
export const sendOTP = (phone, otp_no): any => {
  
  const data = { 'usercode': '8503467669', 'password': 'MERCKSAP651', 'gsmno': phone, 'message': 'Davetlimsiniz dogrulama kodunuz: ' + otp_no, 'msgheader': '8503467669' };
  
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
export const validateEmail = (email): any => {
  return new Promise((resolve, reject) => {
    if (firebase.default.auth().currentUser && firebase.default.auth().currentUser.email == email) {
      resolve(true);
    } else {
      firebase.default.firestore().collection('users')
        .where('email', '==', email)
        .get().then(doc => {
          if (!doc.empty) reject("E-posta adresi kullanılmaktadır.");
          resolve(true);
        }).catch(err => reject(err))
    }
    resolve(true)
  })
}

/* Phone valid */
export const validatePhone = (gsm): any => {
  return new Promise((resolve, reject) => {
    firebase.default.firestore().collection('users')
      .where('phone', '==', gsm)
      .get().then(doc => {
        if (!doc.empty) {
          reject("Telefon numarası kullanılmaktadır.");
        } else {
          resolve(true);
        }

      }).catch(err => reject(err))
  })
}

/* Update User Profile  */
export const updateProfile = (firstname, lastname, email): any => {
  return new Promise((resolve, reject) => {
    let profile_data = {
      firstname: firstname,
      lastname: lastname,
    }
    // If email changed 
    if (firebase.default.auth().currentUser.email != email) {
      Object.assign(profile_data, {
        email: email
      })
    }
    firebase.default.auth().currentUser.updateEmail(email)
      .then(() => {
        firebase.default.firestore().doc(`users/${firebase.default.auth().currentUser.uid}`)
          .update(profile_data).then(() => resolve(true))
      }).catch((err) => {
        reject('Bilgileriniz güncellenemedi. Tekrar deneyin.')
      })

  })
}

/* Remove Profile Photo */
export const removeProfilePhoto = (): any => {
  return new Promise((resolve, reject) => {
    firebase.default.firestore().doc(`users/${firebase.default.auth().currentUser.uid}`).update({photo: ''}).then(() => resolve(true)).catch(err => reject(err))
  })
}

export const getUserProvider = (): any => {
  return firebase.default.auth().currentUser.providerData[0].providerId;
}

/* Save Device Token */
export const saveTokenToFirestore = async (token) => {
 
  const user_id = firebase.default.auth().currentUser.uid;
  var docRef = firebase.default.firestore().collection('users').doc(user_id);
  const is_exist = (await docRef.get()).exists;
  if(!is_exist) return;
  // Assume user is already signed in
  await docRef.update({token: token});
}

/* Get Device Token FMC */
export const getDeviceToken = async () => {

  //https://docs.expo.io/push-notifications/sending-notifications-custom/#how-do-i-write-my-own-apns
  const {data} =  (await Notifications.getDevicePushTokenAsync())
  
  saveTokenToFirestore(data)
  return data;

  // react-native/messaging expo da implemente edilmemiş çalışmıyor. device token'ı almak için  expo-notifications kullanmalısın. 
}

/* Set Allowed Invitation Places */
export const setPublicPermissionPlace = async (province, district, fullname, photo, phone) => {
  return  await firebase.default.firestore().collection(`public/${province}/${district || province}`).doc(firebase.default.auth().currentUser.uid).set({
    fullname: fullname,
    created_at: firebase.default.firestore.FieldValue.serverTimestamp(),
    photo: photo,
    phone: phone
  }).then(() => {

    const allowedPlacesRef = firebase.default.firestore().collection(`users/${firebase.default.auth().currentUser.uid}/allowed_invitation_places/`);

    allowedPlacesRef.doc(province).get().then(r => {
      if(r.exists) {
        // Add district in province if exist district
        if(district) allowedPlacesRef.doc(province).update({district: firebase.default.firestore.FieldValue.arrayUnion(district)})
      } else {
        allowedPlacesRef.doc(province).set({district: firebase.default.firestore.FieldValue.arrayUnion(district || province)})
      }
    })
  })
}

/* Get Async Allowed Invitation Places */
export async function  getUserAllowedPlaces() {
  const places = [];
  const snapshot = firebase.default.firestore().collection(`users/${firebase.default.auth().currentUser.uid}/allowed_invitation_places`).get();
  (await snapshot).docs.forEach(f => { 
    const place = f.data();
    places.push(Object.assign(place, {'id': f.id}))
   })
  return places;
}

/* Delete public geoplace */
export async function deleteAllowedPlace(geoplace) {
  if(!geoplace) return;
  const deleteAllowedPlace = [];
  geoplace.forEach(gp => {
    const del_ = firebase.default.firestore().collection('users')
    .doc(firebase.default.auth().currentUser.uid)
    .collection('allowed_invitation_places')
    .doc(gp.province)
    .update({'district': firebase.default.firestore.FieldValue.arrayRemove(gp.district)});

    const del_public_place = firebase.default.firestore().collection('public').doc(gp.province)
    .collection(gp.district).doc(firebase.default.auth().currentUser.uid).delete();

    deleteAllowedPlace.push(del_);
    deleteAllowedPlace.push(del_public_place);
    
  });
  return await Promise.all(deleteAllowedPlace);
}

/* Forgot password */
export const forgotPassword = (email) => {
  return firebase.default.auth().sendPasswordResetEmail(email)
}

/* Obserable notification */
export const observeNotifications = () => {
  return firebase.default.firestore().collection('users').doc(firebase.default.auth().currentUser.uid).collection('notifications').where('viewed', '==', false);
}


/* Upload image to cloud */
const imageToCloud = async (src) => {
  let ref_ = firebase.default.firestore().collection('users').doc(firebase.default.auth().currentUser.uid);
  try {
    const r = await uploadImage(src, `users/${firebase.default.auth().currentUser.uid}/profile`)
    const url = await r.ref.getDownloadURL()
    await ref_.update({  'photo': url })
    return url;
  } catch (error) {
    console.log("Handling error", error) 
  }
}


/* Get invited events from phone number */
export const getInvitedEventsFromPhone = async (user) => {
  try {
    /*
      Eğer kullanıcı gsm numarasını onaylamadıysa ve normal akışta kayıt olduysa, onaylamadığı bir gsm numarasına ait davetlere katılabilir.
      Bu nedenle davetlerin alınması işlemi gsm numarasının onayının sonucuna uygulama içinde bağlanmıştır.
      ilgili işlev cloud function'dan kaldırıldı.
    */
    //const user = await getUser(firebase.default.auth().currentUser.uid);
    const uref = firebase.default.firestore().collection('users').doc(user.uid)
    if(user.phone) {
      const invitation_ref = firebase.default.firestore().collection('invitations').doc(user.phone);
      invitation_ref.get().then(r => {
        if(!r.exists) return
        const {is_registered_user} = r.data();

        if(!is_registered_user) {
           // add to invitation
          r.ref.update({is_registered_user: true}).then(r => {
            invitation_ref.collection('events').get().then(e => {
              e.docs.forEach(i => {
                uref.collection('invitations').doc(i.id).set({
                  'attendance': false,
                  'invited_date': i.data().invited_date
                }).then(() => {
                  // add notification 
                  firebase.default.firestore().collection('events').doc(i.id).get()
                  .then(evt => {
                    if(!evt.data().owner_user) return;
                    firebase.default.firestore().collection('users').doc(evt.data().owner_user).get().then(usr_ => {
                      const {firstname, lastname} = usr_.data();
                      const message = `${firstname} ${lastname} size bir davet gönderdi.`;
                      addNotification(message, "Yeni bir davetiniz var!", user.uid, {type: 'invitation', 'event_id': i.id})
                      
                    })
                  })
                })
              })
            })
          })
        }
      })
    }
  } catch (error) {
    alert('Invitation read error')
  }
  
}


/* Social Auth */
export const facebookAuth  = async () => {

  try {      
      await Facebook.initializeAsync({ appId: Constants.manifest.facebookAppId, appName: Constants.manifest.facebookDisplayName })

      const {
        type,
        token,
        expires,
        permissions,
        declinedPermissions
      } = await Facebook.logInWithReadPermissionsAsync({
      permissions: [ 'public_profile', 'email']
      })


      if (type === 'success') {
      
        await firebase.default.auth().setPersistence(firebase.default.auth.Auth.Persistence.LOCAL);  // Set persistent auth state
        const credential = firebase.default.auth.FacebookAuthProvider.credential(token);

        
        const r = await firebase.default.auth().signInWithCredential(credential);
      
        
        if(r.additionalUserInfo.isNewUser) {
          // get profile picture from graph api
          const res = await fetch(`https://graph.facebook.com/${r.additionalUserInfo.profile.id}?fields=picture.type(large)&access_token=${token}`);
          const json = await res.json();
  
          
          const user = {
            id:r.user.uid,
            email: r.additionalUserInfo.profile.email,
            firstname: r.additionalUserInfo.profile.first_name,
            lastname: r.additionalUserInfo.profile.last_name,
            phone: null,
            created_at: firebase.default.firestore.FieldValue.serverTimestamp(),
            last_login: firebase.default.firestore.FieldValue.serverTimestamp(),
            otp_no: GenerateOTP(),
            otp_last_validity: nextAvailableOPTDate(0),
            photo: null,
            verificated: false,
            public_to_invitation: false,
            token: null
          };
          
          await firebase.default.firestore().collection('users').doc(firebase.default.auth().currentUser.uid).set(user)
          
          imageToCloud(json.picture.data.url)
        
        }        
        
      } else {
        type === 'cancel'
      }

    } catch ({ message }) {
      alert(`Facebook Login Error: ${message}`);
    }
}


export const googleAuth = async () => {

  try {
    await GoogleSignIn.initAsync({
      //clientId: '{MY_CLIENT_ID}',
      scopes: ['profile', 'email'],
    });

    await GoogleSignIn.askForPlayServicesAsync();
    const { type, user } = await GoogleSignIn.signInAsync();

    if (type === 'success') {
      const user = await GoogleSignIn.signInSilentlyAsync();
      const credential = firebase.default.auth.GoogleAuthProvider.credential(user.auth.idToken, user.auth.accessToken);
      const r = await firebase.default.auth().signInWithCredential(credential);
      
      if(r.additionalUserInfo.isNewUser) {

        const user_ = {
          id: r.user.uid,
          email: user.email,
          firstname: user.firstName,
          lastname: user.lastName,
          phone: null,
          created_at: firebase.default.firestore.FieldValue.serverTimestamp(),
          last_login: firebase.default.firestore.FieldValue.serverTimestamp(),
          otp_no: GenerateOTP(),
          otp_last_validity: nextAvailableOPTDate(0),
          photo: null,
          verificated: false,
          public_to_invitation: false,
          token: null
        };

        await firebase.default.firestore().collection('users').doc(firebase.default.auth().currentUser.uid).set(user_);
        
        imageToCloud(user.photoURL)

      }
      
      
      
      
    }
  } catch ({ message }) {
    alert('login: Error:' + message);
  }
};


export const signInWithApple = async () => {
  ////https://medium.com/nerd-for-tech/apple-google-authentication-in-expo-apps-using-firebase-997125440032
    const appleCredential = await AppleAuthentication.signInAsync({
      requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
          AppleAuthentication.AppleAuthenticationScope.EMAIL
      ],
    });
    const { identityToken, email, fullName } = appleCredential;
    
    
    
    const provider = new firebase.default.auth.OAuthProvider('apple.com');
    const credential = provider.credential({
      idToken: identityToken!,
    });
   
 
    const r =  await firebase.default.auth().signInWithCredential(credential);
    
    if(r.additionalUserInfo.isNewUser) {
      if(!email || !fullName.givenName || !fullName.familyName) {
        throw("E-posta veya ad soyad bilgisine erişilemedi.")
      }
      const user_ = {
        id: r.user.uid,
        email: email,
        firstname: fullName.givenName,
        lastname: fullName.familyName,
        phone: null,
        created_at: firebase.default.firestore.FieldValue.serverTimestamp(),
        last_login: firebase.default.firestore.FieldValue.serverTimestamp(),
        otp_no: GenerateOTP(),
        otp_last_validity: nextAvailableOPTDate(0),
        photo: null,
        verificated: false,
        public_to_invitation: false,
        token: null
      };
      await firebase.default.firestore().collection('users').doc(firebase.default.auth().currentUser.uid).set(user_);
    }  
};


export const appleAuth = async (token) => {
 // const credential = firebase.default.auth.FacebookAuthProvider.credential(token);
  let credential = new firebase.default.auth.OAuthProvider('apple.com').credential(token);
  console.log(credential, "IDENTITY");
  return firebase.default.auth().signInWithCredential(credential);
  
  return credential;
  
  // .credential(
  //   withProviderID: "apple.com",
  //   IDToken: appleIdToken,
  //   rawNonce: rawNonce
  // )
  
  
  // const provider = new firebase.default.auth.OAuthProvider('apple.com');
  // provider.addScope('email');
  // provider.addScope('name');
  // firebase
  // .default
  // .auth()
  // .signInWithPopup(provider)
  // .then((result) => {

  //   alert('test')
  //   /** @type {firebase.auth.OAuthCredential} */
  //   var credential = result.credential;

  //   // The signed-in user info.
  //   var user = result.user;
  //   console.log(user, "user")
  //   // You can also get the Apple OAuth Access and ID Tokens.
  //   var accessToken = credential.accessToken;
  //   var idToken = credential.idToken;

  //   // ...
  // })
  // .catch((error) => {
  //   // Handle Errors here.
  //   var errorCode = error.code;
  //   var errorMessage = error.message;
  //   // The email of the user's account used.
  //   var email = error.email;
  //   // The firebase.auth.AuthCredential type that was used.
  //   var credential = error.credential;

  //   // ...
  // });
}