import React, {useEffect, useState, useContext} from 'react';
import {StyleSheet, View, Image, Pressable } from 'react-native';
import {Button, Input, Text } from '@ui-kitten/components';
import {ImageOverlay} from '../../components/image-overlay.component';
import {ArrowForwardIcon, FacebookIcon, GoogleIcon } from '../../components/icons';
import {KeyboardView} from '../../components/keyboard-view';
import * as firebase from 'firebase';
import {showToastr} from '../../services/toastr';
import {LoaderContext} from '../../components/loader-context';
import * as AppAuth from 'expo-app-auth';
import * as GoogleSignIn from 'expo-google-sign-in';
import * as Facebook from 'expo-facebook';
export const Login = (props) => {

  const { URLSchemes } = AppAuth;
  console.log(URLSchemes)

  const onSignUpButtonPress = (props): void => {
    props.navigation.navigate('Signup')
  };
  const onForgotPassButtonPress = (): void => {
    props.navigation.navigate('Forgot')
  };

  const {setVisible} = useContext(LoaderContext);
  const [email, setEmail] = useState(null)
  const [password, setPassword] = useState(null)


  const onSignInButtonPress = (): void => {
    if(!email || !password) return;
    setVisible(true)
    
    firebase.auth().
    signInWithEmailAndPassword(email, password)
    .then(u => {
    }).catch(err => {
      setVisible(false)
      switch(err.code) {
        case 'auth/network-request-failed':
          showToastr('İsteğiniz zaman aşımına uğradı', 'error')
          break;
        case 'auth/too-many-requests':
          showToastr('Giriş denemesi limiti aşıldı', 'info')
          break;
        case 'auth/invalid-email':
          showToastr('Geçersiz e-posta adresi', 'info')
          break;
        case 'auth/wrong-password':
          showToastr('E-posta veya şifre bilgisi geçersiz', 'info')
          break;
        case 'auth/user-not-found':
          showToastr('E-posta veya şifre bilgisi geçersiz', 'info')
          break;
        default:
          console.log(err)
          showToastr(err.message, 'error')
      }
    }).finally(() => setVisible(false))
  };



  const facebookLogIn  = async () => {
    const appId = '1132663460536712';
    //await Facebook.initializeAsync(appId);
    try {
      await Facebook.initializeAsync({
        appId: appId,
        appName: 'Davetlimsiniz'
      });

      const {
        type,
        token
      } = await Facebook.logInWithReadPermissionsAsync({
        permissions: ['public_profile', 'email'],
      });

      console.log(type)


      if (type === 'success') {
        // Get the user's name using Facebook's Graph API
        //const response = await fetch(`https://graph.facebook.com/me?access_token=${token}`);
        //console.log('Logged in!', `Hi ${(await response.json()).name}!`);
      } else {
        // type === 'cancel'
      }
    } catch (e) {
      console.log(e)
      alert("hata")
      //alert(`Facebook Login Error: ${message}`);
    }
  }





  const facebookLoginFirebase = () => {
    console.log("clicked")
    let provider = new firebase.auth.FacebookAuthProvider();
    //provider.addScope('user_birthday');
    //firebase.auth().languageCode = 'tr';
  
    provider.setCustomParameters({
      'display': 'popup'
    });

    firebase
    .auth()
    .signInWithPopup(provider)
    .then((result) => {
      console.log(result)

      var credential = result.credential;

      // The signed-in user info.
      var user = result.user;

      // This gives you a Facebook Access Token. You can use it to access the Facebook API.
      var accessToken = credential.toJSON();
      console.log(accessToken);

      // ...
    })
    .catch((error) => {
      // Handle Errors here.
      var errorCode = error.code;
      var errorMessage = error.message;
      // The email of the user's account used.
      var email = error.email;
      // The firebase.auth.AuthCredential type that was used.
      var credential = error.credential;

      // ...
    });
  }

  const _syncUserWithStateAsync = async () => {
    const user = await GoogleSignIn.signInSilentlyAsync();
    console.log(user)
  };
  const signInAsync = async () => {
    try {
      await GoogleSignIn.askForPlayServicesAsync();
      const { type, user } = await GoogleSignIn.signInAsync();
      if (type === 'success') {
        _syncUserWithStateAsync();
      }
    } catch ({ message }) {
      alert('login: Error:' + message);
    }
  };

  useEffect(() => {
    setVisible(false)  
  }, [])

  return (
    <KeyboardView>
      <ImageOverlay
        style={styles.container}
        source={require('../../assets/images/image-background.png')}>
        <View style={styles.signInContainer}>
          <Text
            style={styles.signInLabel}
            status='control'
            category='h4'>
            OTURUM AÇ
          </Text>
          <Button
            style={styles.signUpButton}
            appearance='ghost'
            status='control'
            size='giant'
            accessoryLeft={ArrowForwardIcon}
            onPress={() => onSignUpButtonPress(props)}>
            KAYIT
          </Button>
        </View>
        
        <View style={styles.formContainer}>

          <View style={styles.logoContainer}>
            <Image style={styles.logo} source={require('../../assets/images/image-app-icon.png')}></Image>
          </View>

          <Input
            label='E-POSTA'
            placeholder='Email'
            status='control'
            onChangeText={(value => setEmail(value))}
          />
          <Input
            style={styles.passwordInput}
            secureTextEntry={true}
            placeholder='****'
            label='ŞİFRE'
            status='control'
            onChangeText={(value => setPassword(value))}
          />
        </View>

        <Button size='large' onPress={() => onSignInButtonPress()}> OTURUM AÇ </Button>
        <Button size='large' onPress={facebookLogIn} style={styles.facebookLogin} accessoryLeft={FacebookIcon}> Facebook ile Oturum Aç </Button>
        <Button size='large' onPress={facebookLoginFirebase} style={styles.facebookLogin} accessoryLeft={FacebookIcon}> Facebook2 ile Oturum Aç </Button>
        <Button size='large' onPress={signInAsync} style={styles.googleLogin} accessoryLeft={GoogleIcon}> Google ile Oturum Aç </Button>
        <View style={styles.forgotPassworContainer}>
          <Pressable onPress={onForgotPassButtonPress}>
            <Text style={styles.forgotPasswordText}>Şifremi unuttum</Text>
          </Pressable>
         
        </View>
      </ImageOverlay>
    </KeyboardView>
 
  );
}

export default Login;

/* Styles */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 24,
    paddingHorizontal: 16,
  },
  signInContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 24,
  },
  formContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  passwordInput: {
    marginTop: 16,
  },
  signInLabel: {
    flex: 1,
  },
  signUpButton: {
    flexDirection: 'row-reverse',
    paddingHorizontal: 0,
  },
  forgotPassworContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  },
  forgotPasswordText: {
    alignSelf: 'center',
    marginBottom: 16,
    marginTop:16,
    color:'#fff'
  },
  logoContainer: {
    alignItems: 'center',
    justifyContent: 'center'
  },
  logo: {
    width:100,
    height:100
  },
  facebookLogin: {
    marginTop:20,
    backgroundColor:'#3b5998',
    borderColor:'#3b5998'
  },
  googleLogin: {
    marginTop:20,
    backgroundColor:'#666',
    borderColor:'#666'
  }
});

