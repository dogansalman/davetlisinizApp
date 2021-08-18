import React, {useState, useContext} from 'react';
import { View, StyleSheet, Dimensions, Modal} from 'react-native';
import { Button, CheckBox, Text } from '@ui-kitten/components';
import { TextField } from '../../components/textfield';
import {ArrowForwardIconOutline } from '../../components/icons';
import {KeyboardView} from '../../components/keyboard-view';
import {LoaderContext} from '../../components/loader-context';
import {Validation} from '../../components/validation';
import {SingUp, validateEmail, validatePhone, sendOTP} from '../../services/user-auth';
import {showToastr} from '../../services/toastr';
import {WavyHeader} from '../../components/wavy-header';
// import { WebView } from 'react-native-webview';

export const SingUpScreen = (props) => {

  const {setVisible} = useContext(LoaderContext);
  const [firstname, setFirstName] = useState(null);
  const [lastname, setLastname] = useState(null);
  const [email, setEmail] = useState(null);
  const [password, setPassword] = useState(null);
  const [password_reply, setPasswordReply] = useState(null);
  const [gsm, setGsm] = useState(null);
  const [tersm_accepted, setTermAccepted] = useState(null);
  const [showPolicy, setShowPolicy] = useState(false)
  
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
        <WavyHeader
        customStyles={styles.svgCurve}
        customHeight={160}
        customTop={130}
        customBgColor="#EE5253"
        customWavePattern="M0,96L48,112C96,128,192,160,288,186.7C384,213,480,235,576,213.3C672,192,768,128,864,128C960,128,1056,192,1152,208C1248,224,1344,192,1392,176L1440,160L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
        />
        
      <View style={styles.headerContainer}>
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
            OTURUM AÇ
          </Button>
        </View>
      </View>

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
        <Button
          appearance='ghost'
          size='medium'
          onPress={() => setShowPolicy(true)}>
          Kullanım Sözleşmesi ve Gizlilik Koşulları
        </Button>
      </View>
    
      <Modal animationType="slide" transparent={true} visible={showPolicy}
      onRequestClose={() => {
        setShowPolicy(false)
      }}
      >
        <View style={{flex:1, backgroundColor:'#fff'}}>
          {/* <WebView source={{ uri: 'https://davetlimsiniz.com/policy' }} style={{ marginTop: 0 }} />           */}
        </View>
        <View style={{backgroundColor:'#fff'}}>
            <Button
              appearance='ghost'
              size='medium'
              onPress={() => setShowPolicy(false)}>
              Gizlilik Koşullarını Okudum
            </Button>
          </View>
      </Modal>

      <View>
        <Button
          disabled={!tersm_accepted}
          style={styles.signUpButton}
          size='large'
          onPress={onSignUpButtonPress}>
          KAYIT
        </Button>
      </View>
      
    </KeyboardView>
  );
}

/* Styles */
const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
  },
  headerContainer: {
    minHeight: 150,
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
  svgCurve: {
    position: 'absolute',
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height
  },
})

export default SingUpScreen;
