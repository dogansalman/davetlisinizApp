import React from 'react';
import { View, StyleSheet } from 'react-native';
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


const onSignInButtonPress = (navigation): void => {
  navigation && navigation.navigate('Login');
};



export default class Signup extends React.Component  {

  constructor(props) {
    super(props);
    this.state = {
      firstname: '',
      lastname: '',
      email: '' ,
      password: '',
      gsm: '',
      termsAccepted: false,
      showSpinner: false
    }
  }

  onSignUpButtonPress = (): void => {

    this.setState({showSpinner: true})

    firebase.auth().createUserWithEmailAndPassword(this.state.email, this.state.password)
    .then((response) => {
      const uid = response.user.uid
      const data = {
        id:uid,
        email: this.state.email,
        firstname: this.state.firstname,
        lastname: this.state.lastname
      };
      const usersRef = firebase.firestore().collection('users')
      usersRef.doc(uid).set(data).then(() => {
        this.setState({showSpinner: false})
      })
    }).catch((error) => {
      this.setState({showSpinner: false})
      alert("Ups! Bir şeyler ters gitti :(")
    }) 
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
        

          <Input
            placeholder='Doğan'
            label='AD'
            autoCapitalize='words'
            onChangeText={(value => this.setState({'firstname': value}))}
          />
          <Input
            style={styles.formInput}
            placeholder='Salman'
            label='SOYAD'
            autoCapitalize='words'
            onChangeText={(value => this.setState({'lastname': value}))}
          />
   
          <TextField
          label={"E-POSTA"}
          validate={'email'}
          val={this.state.email}
          style={styles.formInput}
          onChangeText={value => this.setState({'email': value})}/>

          <TextField
          label={'GSM'}
          validate={'gsm'}
          placeholder='0555000000'
          val={this.state.gsm}
          style={styles.formInput}
          onChangeText={value => this.setState({'gsm': value})}/>
          <Input
            style={styles.formInput}
            label='ŞİFRE'
            placeholder='****'
            secureTextEntry={true}
            onChangeText={(value => this.setState({'password': value}))}
          />
          <CheckBox
            style={styles.termsCheckBox}
            checked={false}
            onChange={(checked: boolean) => this.setState({'termsAccepted': checked})}>
            Bir hesap oluşturarak, Davetlimsiniz kullanım sözleşmesini ve gizlilik politikasını kabul ediyorum.
          </CheckBox>
          <SpinnerLoader visible={this.state.showSpinner} />
        </View>
        <Button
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
    tintColor: 'text-basic-color',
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
  },
  termsCheckBox: {
    marginTop: 20,
  },
  termsCheckBoxText: {
    fontSize: 11,
    lineHeight: 14,
    color: 'text-hint-color',
  },
})

