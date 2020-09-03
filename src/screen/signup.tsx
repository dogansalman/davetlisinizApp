import React from 'react';
import { View, StyleSheet, Alert} from 'react-native';
import {
  Button,
  CheckBox,
  Divider,
  Input,
  Text
} from '@ui-kitten/components';
import { ImageOverlay } from '../components/image-overlay.component';
import {TextField} from '../components/textfield';
import {
  ArrowForwardIconOutline,
  FacebookIcon,
  GoogleIcon,
  TwitterIcon,
} from '../components/icons';
import {KeyboardView} from '../components/keyboard-view';
import * as firebase from 'firebase'
import {SpinnerLoader} from '../components/spinnerloader';
import {Validation} from '../components/validation';



const onSignInButtonPress = (navigation): void => {
  navigation && navigation.navigate('Login');
};



export default class Signup extends React.Component  {


  constructor(props) {
    super(props);
    this.state = {
      firstname: null,
      lastname: null,
      email: null ,
      password: null,
      password_reply: null,
      gsm: null,
      termsAccepted: false,
      showSpinner: false
    }
  }

  /* SingUp */
  SingUp =(): any => {
    firebase.auth().createUserWithEmailAndPassword(this.state.email, this.state.password)
    .then((response) => {
      const uid = response.user.uid
      const userDetail = {
        id:uid,
        email: this.state.email,
        firstname: this.state.firstname,
        lastname: this.state.lastname,
        phone: this.state.gsm,
        created_at: Date.now(),
        last_login: Date.now(),
        photo: null
      };

      const usersRef = firebase.firestore().collection('users')
      usersRef.doc(uid).set(userDetail).then(() => {
        this.setState({showSpinner: false})
      })
    }).catch((error) => {
      this.setState({showSpinner: false})
      alert("Ups! Bir şeyler ters gitti :(")
    }) 
  }

  /* E-mail address valid */
  validateEmail = (): any => {
    return new Promise((resolve, reject) => {
      firebase.firestore().collection('users')
      .where('email', '==', this.state.email)
      .get().then(doc => {
        if(!doc.empty) reject("E-posta adresi kullanılmaktadır.");
        resolve();
      }).catch(err => reject(err))
    })
  }
  /* Phone valid */
  validatePhone = (): any => {
    return new Promise((resolve, reject) => {
      firebase.firestore().collection('users')
      .where('phone', '==', this.state.gsm)
      .get().then(doc => {
        if(!doc.empty) reject("Telefon numarası kullanılmaktadır.");
        resolve();
      }).catch(err => reject(err))
    })
  }
  
  onSignUpButtonPress = (): void => {
    /* Validation */
    if(this.state.password != this.state.password_reply) {
      Alert.alert("", "Şifre tekrarı hatalı.", [{text:'Tamam'}]);
    }
    Validation([
      {required: this.state.firstname},
      {required: this.state.lastname},
      {email: this.state.email},
      {password: this.state.password},
      {password: this.state.password_reply},
      {gsm: this.state.gsm}
    ])
    .then(() =>  this.setState({showSpinner: true}))
    .then(() =>  this.validateEmail())
    .then(() =>  this.validatePhone())
    .then(() =>  this.SingUp())
    .catch(err => {
      this.setState({showSpinner: false})
      Alert.alert("", err, [{text: "Tamam"}]);
    }).finally(() =>   this.setState({showSpinner: false}))
  };
 
  render() {
    return (
      <KeyboardView style={styles.container}>
        <ImageOverlay
          style={styles.headerContainer}
          source={require('../assets/images/image-background.png')}>
          <View style={styles.signUpContainer}>
            <Text
              style={styles.signInLabel}
              category='h4'
              status='control'>
              KAYIT
            </Text>
            <Button
              style={styles.signInButton}
              appearance='ghost'
              status='control'
              size='giant'
              accessoryLeft={ArrowForwardIconOutline}
              onPress={() => onSignInButtonPress(this.props.navigation)}>
              Giriş
            </Button>
          </View>
        </ImageOverlay>
        
        <View style={styles.socialAuthContainer}>
          <Text style={styles.socialAuthHintText}>
            Sosyal hesabınız ile oturum açın
          </Text>
          <View style={styles.socialAuthButtonsContainer}>
            <Button
              appearance='ghost'
              size='giant'
              status='basic'
              accessoryRight={GoogleIcon}
            />
            <Button
              appearance='ghost'
              size='giant'
              status='basic'
              accessoryRight={FacebookIcon}
            />
            <Button
              appearance='ghost'
              size='giant'
              status='basic'
              accessoryRight={TwitterIcon}
            />
          </View>
        </View>
        <View style={styles.orContainer}>
          <Divider style={styles.divider}/>
          <Text
            style={styles.orLabel}
            category='h5'>
            VEYA
          </Text>
          <Divider style={styles.divider}/>
        </View>
        <Text
          style={styles.emailSignLabel}>
          Yeni Hesap Oluştur
        </Text>
        <View style={[styles.container, styles.formContainer]}>
          <TextField
          label={"AD"}
          validate={'required'}
          val={this.state.firstname}
          placeholder={'Adınız'}
          autoCapitalize={'words'}
          style={{'backgroundColor': 'color-danger-background'}}
          onChangeText={value => this.setState({'firstname': value})}/>
    
          <TextField
          label={"SOYAD"}
          validate={'required'}
          val={this.state.lastname}
          placeholder={'Soyadınız'}
          autoCapitalize={'words'}
          style={styles.formInput}
          onChangeText={value => this.setState({'lastname': value})}/>
   
          <TextField
          label={"E-POSTA"}
          validate={'email'}
          placeholder={'E-posta adresiniz'}
          val={this.state.email}
          keyboardType={'email-address'}
          style={styles.formInput}
          onChangeText={value => this.setState({'email': value})}/>

          <TextField
          label={'GSM'}
          validate={'gsm'}
          placeholder='0555000000'
          val={this.state.gsm}
          keyboardType={'numeric'}
          style={styles.formInput}
          onChangeText={value => this.setState({'gsm': value})}/>

          <TextField
          label={'ŞİFRE'}
          secureTextEntry={true}
          validate={'password'}
          placeholder='*****'
          val={this.state.password}
          style={styles.formInput}
          onChangeText={value => this.setState({'password': value})}/>

          <TextField
          label={'ŞİFRE (TEKRAR)'}
          secureTextEntry={true}
          validate={'password'}
          placeholder='*****'
          val={this.state.password_reply}
          style={styles.formInput}
          onChangeText={value => this.setState({'password_reply': value})}/>
     
          <CheckBox
            style={styles.termsCheckBox}
            checked={this.state.termsAccepted}
            onChange={(checked: boolean) => this.setState({'termsAccepted': checked})}>
            Bir hesap oluşturarak, Davetlimsiniz kullanım sözleşmesini ve gizlilik politikasını kabul ediyorum.
          </CheckBox>
          <SpinnerLoader visible={this.state.showSpinner} />
        </View>
        <Button
          disabled={!this.state.termsAccepted}
          style={styles.signUpButton}
          size='large'
          onPress={() => this.onSignUpButtonPress()}>
          KAYIT
        </Button>
      </KeyboardView>
    );
  }

};

/* Styles */
const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
  },
  headerContainer: {
    minHeight: 216,
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 44,
  },
  signUpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 32,
  },
  socialAuthContainer: {
    marginTop: 24,
  },
  socialAuthButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  },
  socialAuthHintText: {
    alignSelf: 'center',
    marginBottom: 16,
  },
  formContainer: {
    marginTop: 48,
    paddingHorizontal: 16,
  },
  evaButton: {
    maxWidth: 72,
    paddingHorizontal: 0,
  },
  signInLabel: {
    flex: 1,
  },
  signInButton: {
    flexDirection: 'row-reverse',
    paddingHorizontal: 0,
  },
  signUpButton: {
    marginVertical: 24,
    marginHorizontal: 16,
  },
  socialAuthIcon: {
    tintColor: '#ffffff',
  },
  orContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 52,
  },
  divider: {
    flex: 1,
  },
  orLabel: {
    marginHorizontal: 8,
  },
  emailSignLabel: {
    alignSelf: 'center',
    marginTop: 8,
  },
  formInput: {
    marginTop: 16,
    backgroundColor:'#a83432',
  },
  termsCheckBox: {
    marginTop: 20,
  },
  termsCheckBoxText: {
    fontSize: 11,
    lineHeight: 14,
    color: '#666',
  },
})

