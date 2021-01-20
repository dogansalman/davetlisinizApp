import React, {useEffect, useState, useContext} from 'react';
import {StyleSheet, View, Image } from 'react-native';
import {Button, Input, Text } from '@ui-kitten/components';
import {ImageOverlay} from '../../components/image-overlay.component';
import {ArrowForwardIcon, FacebookIcon, GoogleIcon, TwitterIcon } from '../../components/icons';
import {KeyboardView} from '../../components/keyboard-view';
import * as firebase from 'firebase';
import {showToastr} from '../../services/toastr';
import {LoaderContext} from '../../components/loader-context';

export const Login = (props): React.ReactElement => {

  const onSignUpButtonPress = (props): void => {
    props.navigation.navigate('Signup')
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

        <Button
          size='medium'
          onPress={() => onSignInButtonPress()}>
          OTURUM AÇ
        </Button>
        <View style={styles.socialAuthContainer}>
          <Text
            style={styles.socialAuthHintText}
            status='control'>
            Sosyal hesaplarınız ile kayıt olun
          </Text>
          <View style={styles.socialAuthButtonsContainer}>
            <Button
              appearance='ghost'
              size='giant'
              status='control'
              accessoryLeft= {GoogleIcon}
            />
            <Button
              appearance='ghost'
              size='giant'
              status='control'
              accessoryLeft={FacebookIcon}
            />
            <Button
              appearance='ghost'
              size='giant'
              status='control'
              accessoryLeft={TwitterIcon}
            />
          </View>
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
  socialAuthContainer: {
    marginTop: 48,
  },
  evaButton: {
    maxWidth: 72,
    paddingHorizontal: 0,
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
  socialAuthButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  },
  socialAuthHintText: {
    alignSelf: 'center',
    marginBottom: 16
  },
  logoContainer: {
    alignItems: 'center',
    justifyContent: 'center'
  },
  logo: {
    width:100,
    height:100
  },
  logoText: {
  color:'#ffffff',
  fontSize:22
  }
});

