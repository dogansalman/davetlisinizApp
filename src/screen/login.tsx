import React from 'react';
import {StyleSheet, View, Image, Alert } from 'react-native';
import {Button, Input, Text } from '@ui-kitten/components';
import {ImageOverlay} from '../components/image-overlay.component';
import {ArrowForwardIcon, FacebookIcon, GoogleIcon, TwitterIcon } from '../components/icons';
import {KeyboardView} from '../components/keyboard-view';
import * as firebase from 'firebase';
import {SpinnerLoader} from '../components/spinnerloader';

const onSignUpButtonPress = (props): void => {
  props.navigate('Signup')
};

export default class Login extends React.Component {

  constructor(props) {
    super(props)
    this.state = {
      'email': '',
      'password': '',
      'showSpinner': false
    }
  }
  
  onSignInButtonPress = (): void => {
    this.setState({"showSpinner": true})
    firebase.auth().
    signInWithEmailAndPassword(this.state.email, this.state.password)
    .then(u => {
      this.setState({"showSpiner": false})
    }).catch(err => {
      this.setState({"showSpiner": false})
      switch(err.code) {
        case 'auth/network-request-failed':
          Alert.alert("", "İsteğiniz zaman aşımına uğradı.", [{text:'Tamam'}]);
          break;
        case 'auth/too-many-requests':
          Alert.alert("", "Çok fazla giriş isteği gerçekleşti.", [{text:'Tamam'}]);
          break;
        case 'auth/invalid-email':
          Alert.alert("", "Geçersiz e-posta adresi.", [{text:'Tamam'}]);
          break;
        case 'auth/wrong-password':
          Alert.alert("", "E-posta veya şifre bilgisi geçersiz", [{text:'Tamam'}]);
          break;
        case 'auth/user-not-found':
          Alert.alert("", "E-posta veya şifre bilgisi geçersiz", [{text:'Tamam'}]);
          break;
        default:
          Alert.alert("", err.message, [{text:'Tamam'}]);
      }
    }).finally(() =>  this.setState({"showSpinner": false}))
};

  render() {
    return (
      <KeyboardView>
        <ImageOverlay
          style={styles.container}
          source={require('../assets/images/image-background.png')}>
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
              onPress={() => onSignUpButtonPress(this.props.navigation)}>
              KAYIT
            </Button>
          </View>
          
          <View style={styles.formContainer}>
  
            <View style={styles.logoContainer}>
              <Image style={styles.logo} source={require('../assets/images/logo.png')}></Image>
            </View>
  
            <Input
              label='E-POSTA'
              placeholder='Email'
              status='control'
              onChangeText={(value => this.setState({'email': value}))}
            />
            <Input
              style={styles.passwordInput}
              secureTextEntry={true}
              placeholder='****'
              label='ŞİFRE'
              status='control'
              onChangeText={(value => this.setState({'password': value}))}
            />
          </View>

          <Button
            status='control'
            size='large'
            onPress={() => this.onSignInButtonPress()}>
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
          <SpinnerLoader  visible={this.state.showSpinner} />
        </ImageOverlay>
       
  </KeyboardView>
   
    );
  } 
};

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

