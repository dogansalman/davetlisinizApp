import React from 'react';
import {StyleSheet, View, Image } from 'react-native';
import {Button, Input, Text } from '@ui-kitten/components';
import {ImageOverlay} from '../../components/image-overlay.component';
import {ArrowForwardIcon, FacebookIcon, GoogleIcon, TwitterIcon } from '../../components/icons';
import {KeyboardView} from '../../components/keyboard-view';
import * as firebase from 'firebase';
import {showToastr} from '../../services/toastr';
import LoaderContext from '../../components/loader-context';
import Svg, { Path } from "react-native-svg"


const Icon1 = (props): React.ReactElement => (
  <Svg fill={'#fff'} viewBox="0 0 512 512" width={512} height={512} {...props}>
  <Path d="M480 264a7.98 7.98 0 00-2.228-5.512l.008-.019L416 193.9V24a8 8 0 00-8-8H104a8 8 0 00-8 8v169.9l-61.78 64.57.008.019A7.982 7.982 0 0032 264v224h.016A7.955 7.955 0 0040 496h432a7.955 7.955 0 007.984-8H480zm-250.469 16H192v-32a24.028 24.028 0 0024-24 8 8 0 0116 0 24 24 0 0048 0 8 8 0 0116 0v16a24.028 24.028 0 0024 24v16h-37.53a47.79 47.79 0 00-52.939 0zM248 128.009c.065-2.445 3.393-9.415 8-17.179 4.606 7.76 7.932 14.728 8 17.176a8 8 0 01-16 0zM248 152h16v16h-16zm72.744 32a7.264 7.264 0 017.256 7.255V240a8 8 0 01-16 0v-16a24 24 0 00-48 0 8 8 0 01-16 0 24 24 0 00-48 0 8 8 0 01-16 0v-32.745a7.264 7.264 0 017.256-7.255zM328 296a8 8 0 008-8v-30.131A23.943 23.943 0 00344 240v-48.745A23.282 23.282 0 00320.744 168H280v-24a7.975 7.975 0 00-2.345-5.659A23.858 23.858 0 00280 128c0-10.227-12.181-28.965-17.418-36.547a8 8 0 00-13.164 0C244.181 99.035 232 117.773 232 128a23.858 23.858 0 002.345 10.341A7.975 7.975 0 00232 144v24h-40.744A23.282 23.282 0 00168 191.255V224a23.943 23.943 0 008 17.869V288a8 8 0 008 8h28.625l-15.308 16H144V64h224v248h-53.316l-15.309-16zm-232-.674L64.343 272H96zm57.629 62.337L48 468.066V279.833zm11.152-11.656L140.344 328h41.665zM371.656 328l-24.437 18.006L329.991 328zM464 279.833v188.233l-105.629-110.4zM416 272h31.656L416 295.325zm37.273-16H416v-38.957zM400 32v275.115L384 318.9V56a8 8 0 00-8-8H136a8 8 0 00-8 8v262.9l-16-11.79V32zM96 217.043V256H58.727zM58.726 480l174.261-182.139a31.785 31.785 0 0146.027 0L453.274 480z" />
</Svg>
);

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
      //console.log("1000")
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

          <Icon1></Icon1>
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

