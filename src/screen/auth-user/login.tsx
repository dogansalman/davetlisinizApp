import React from 'react';
import {StyleSheet, View, Image } from 'react-native';
import {Button, Input, Text } from '@ui-kitten/components';
import {ImageOverlay} from '../../components/image-overlay.component';
import {ArrowForwardIcon, FacebookIcon, GoogleIcon, TwitterIcon } from '../../components/icons';
import {KeyboardView} from '../../components/keyboard-view';
import * as firebase from 'firebase';
import {showToastr} from '../../services/toastr';
import LoaderContext from '../../components/loader-context';
import {BirthDaySvgIcon} from '../../components/icons';





const onSignUpButtonPress = (props): void => {
  props.navigate('Signup')
};


export default class Login extends React.Component {

  static contextType = LoaderContext
  constructor(props) {
    super(props)
    this.state = {
      'email': '',
      'password': ''
    }
  }
  
  componentDidMount() {
    setTimeout(() => {
      this.context.setVisible({visible: false})    
    }, (1000));
  }
  onSignInButtonPress = (): void => {
    this.context.setVisible({visible: true})
    firebase.auth().
    signInWithEmailAndPassword(this.state.email, this.state.password)
    .then(u => {
      this.setState({"showSpiner": false})
    }).catch(err => {
      this.setState({"showSpiner": false})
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
          showToastr(err.message, 'error')
      }
    }).finally(() => this.context.setVisible({visible: false}))
};

  render() {
    return (
      <KeyboardView>
        <ImageOverlay
          style={styles.container}
          source={require('../../assets/images/image-background.png')}>
          <View style={styles.signInContainer}>

          <BirthDaySvgIcon fill={'#fff'} width={50} height={50} ></BirthDaySvgIcon>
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
              <Image style={styles.logo} source={require('../../assets/images/logo.png')}></Image>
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
            size='medium'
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

