import React, {useState, useContext} from 'react';
import { View, StyleSheet} from 'react-native';
import { Button, CheckBox, Divider, Text } from '@ui-kitten/components';
import { ImageOverlay } from '../../components/image-overlay.component';
import { TextField } from '../../components/textfield';
import {ArrowForwardIconOutline, FacebookIcon, GoogleIcon, TwitterIcon } from '../../components/icons';
import {KeyboardView} from '../../components/keyboard-view';
import {LoaderContext} from '../../components/loader-context';
import {Validation} from '../../components/validation';
import {SingUp, validateEmail, validatePhone, sendOTP} from '../../services/user-auth';
import {showToastr} from '../../services/toastr';


export const SingUpScreen = (props): React.ReactElement => {

  const {setVisible} = useContext(LoaderContext);
  const [firstname, setFirstName] = useState(null);
  const [lastname, setLastname] = useState(null);
  const [email, setEmail] = useState(null);
  const [password, setPassword] = useState(null);
  const [password_reply, setPasswordReply] = useState(null);
  const [gsm, setGsm] = useState(null);
  const [tersm_accepted, setTermAccepted] = useState(null);
  
  const onSignInButtonPress = (navigation): void => {
    navigation && navigation.navigate('Login');
  };

    /* SingUp */
  const SingUpUser = (): any => {
    setVisible(true)
    SingUp(email, password, firstname, lastname, gsm)
    .then((user) => sendOTP(user.phone, user.otp_no))
    .then(() => setVisible(false))
    .catch((err) => {      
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
        case 'auth/email-already-in-use':
          showToastr('E-posta zaten kullanılmaktadır.', 'info')
          break;
        case 'auth/user-not-found':
          showToastr('E-posta veya şifre bilgisi geçersiz', 'info')
          break;
        default:
          showToastr('Ups! Bir şeyler ters gitti :(', 'error')
      }
      
    })
  }
  
  const onSignUpButtonPress = (): void => {
 
    /* Validation */
    if(password != password_reply) {
      showToastr('Şifre tekrarı hatalı.', 'info')
      return;
    }

    Validation([
      {required: firstname},
      {required: lastname},
      {email: email},
      {password: password},
      {password: password_reply},
      {gsm: gsm}
    ])
    .then(() =>  setVisible(true))
    .then(() =>  validateEmail(email))
    .then(() =>  validatePhone(gsm))
    .then(() =>  SingUpUser())
    .catch(err => {
      showToastr(err, 'error')
    }).finally(() => {
        setVisible(false)
    })
  };

  return (
    <KeyboardView style={styles.container}>
      <ImageOverlay
        style={styles.headerContainer}
        source={require('../../assets/images/image-background.png')}>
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
            onPress={() => onSignInButtonPress(props.navigation)}>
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
        val={firstname}
        placeholder={'Adınız'}
        autoCapitalize={'words'}
        style={{'backgroundColor': 'color-danger-background'}}
        onChangeText={value => setFirstName(value)}/>
  
        <TextField
        label={"SOYAD"}
        validate={'required'}
        val={lastname}
        placeholder={'Soyadınız'}
        autoCapitalize={'words'}
        style={styles.formInput}
        onChangeText={value => setLastname(value)}/>
 
        <TextField
        label={"E-POSTA"}
        validate={'email'}
        placeholder={'E-posta adresiniz'}
        val={email}
        keyboardType={'email-address'}
        style={styles.formInput}
        onChangeText={value => setEmail(value)}/>

        <TextField
        label={'GSM'}
        validate={'gsm'}
        placeholder='555000000'
        val={gsm}
        keyboardType={'numeric'}
        style={styles.formInput}
        onChangeText={value => setGsm(value)}/>

        <TextField
        label={'ŞİFRE'}
        secureTextEntry={true}
        validate={'password'}
        placeholder='*****'
        val={password}
        style={styles.formInput}
        onChangeText={value => setPassword(value)}/>

        <TextField
        label={'ŞİFRE (TEKRAR)'}
        secureTextEntry={true}
        validate={'password'}
        placeholder='*****'
        val={password_reply}
        style={styles.formInput}
        onChangeText={value => setPasswordReply(value)}/>
   
        <CheckBox
          style={styles.termsCheckBox}
          checked={tersm_accepted}
          onChange={(checked: boolean) => setTermAccepted(checked)}>
          Bir hesap oluşturarak, Davetlimsiniz kullanım sözleşmesini ve gizlilik politikasını kabul ediyorum.
        </CheckBox>
      </View>
      <Button
        disabled={!tersm_accepted}
        style={styles.signUpButton}
        size='large'
        onPress={onSignUpButtonPress}>
        KAYIT
      </Button>
    </KeyboardView>
  );
}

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

export default SingUpScreen;
