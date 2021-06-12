import React, {useEffect, useState, useContext} from 'react';
import {StyleSheet, View, Image, Pressable, Dimensions, Platform } from 'react-native';
import {Button, Input, Text } from '@ui-kitten/components';
import {ArrowForwardIcon, FacebookIcon, GoogleIcon, AppleIcon } from '../../components/icons';
import {KeyboardView} from '../../components/keyboard-view';
import * as firebase from 'firebase';
import {showToastr} from '../../services/toastr';
import {LoaderContext} from '../../components/loader-context';
import {WavyHeader} from '../../components/wavy-header';
import {facebookAuth, googleAuth, signInWithApple} from '../../services/user-auth';
import * as AppleAuthentication from 'expo-apple-authentication';


export const Login = (props) => {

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
    
    firebase.default.auth().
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
    
  const SingInBtn = (): React.ReactElement  => {
    return (
      <Pressable  style={({ pressed }) => [ {backgroundColor: pressed  ? '#f55d5e'  : '#EE5253'}, styles.pressableBtn]} onPress={onSignInButtonPress}>
        <View style={{flexDirection:'row', height:50, alignSelf:'center'}}>
          <View style={{alignSelf:'center'}}>
          <Text category='p1'  style={{color:'#fff', fontWeight:'bold'}}> Oturum Aç </Text>
          </View>
        </View>
      </Pressable>
    );
  }
  
  const FacebookAuthBtn = (): React.ReactElement  => {
    return (
      <Pressable  style={({ pressed }) => [ {backgroundColor: pressed  ? '#f4f4f4'  : '#fff'}, styles.pressableBtn, {width:60, margin:8, margin:8}]} onPress={facebookAuth}>
        <View style={{flexDirection:'row', height:50, alignSelf:'center'}}>
          <View style={{alignSelf:'center'}}>
            <FacebookIcon fill={'#4767a8'} width={30} height={30}></FacebookIcon>
          </View>
        </View>
      </Pressable>
    );
  }

  const GoogleAuthBtn = (): React.ReactElement  => {
    return (
      <Pressable  style={({ pressed }) => [ {backgroundColor: pressed  ? '#f4f4f4'  : '#fff'}, styles.pressableBtn, {width:60, margin:8}]} onPress={googleAuth}>
        <View style={{flexDirection:'row', height:50, alignSelf:'center'}}>
          <View style={{alignSelf:'center'}}>
            <GoogleIcon fill={'#666'} width={25} height={25}></GoogleIcon>
          </View>
        </View>
      </Pressable>
    );
  }

  const AppleAuthBtn = (): React.ReactElement  => {
    return (
      <Pressable  style={({ pressed }) => [ {backgroundColor: pressed  ? '#f4f4f4'  : '#fff'}, styles.pressableBtn, {width:60, margin:8}]} 
        onPress={async () => {
            try {
              await signInWithApple();
              // signed in
            } catch (e) {
              if (e.code === 'ERR_CANCELED') {
                // handle that the user canceled the sign-in flow
              } else {
                // handle other errors
                alert(e)
              }
            }
      }}>
      <View style={{flexDirection:'row', height:50, alignSelf:'center'}}>
        <View style={{alignSelf:'center'}}>
          <AppleIcon backgroundColor={'#666'} fill={'#000'} width={25} height={25}></AppleIcon>
        </View>
      </View>
    </Pressable>

     
        
         
      
   
//    <AppleAuthentication.AppleAuthenticationButton
//    buttonType={AppleAuthentication.AppleAuthenticationButtonType.SIGN_IN}
//    buttonStyle={AppleAuthentication.AppleAuthenticationButtonStyle.WHITE}
//    cornerRadius={5}
//    style={{ marginTop:20, height: 50 }}
//    onPress={async () => {
//      try {
//        await signInWithApple();
//        // signed in
//      } catch (e) {
//        if (e.code === 'ERR_CANCELED') {
//          // handle that the user canceled the sign-in flow
//        } else {
//          // handle other errors
//          alert(e)
//        }
//      }
//    }}
//  />
    );
  }


  useEffect(() => {
    setVisible(false)  
  }, [])

  return (
    <KeyboardView>
      <View style={[styles.container, {backgroundColor:'#fff'}]}>
        <WavyHeader
        customStyles={styles.svgCurve}
        customHeight={160}
        customTop={120}
        customBgColor="#EE5253"
        customWavePattern="M0,96L48,112C96,128,192,160,288,186.7C384,213,480,235,576,213.3C672,192,768,128,864,128C960,128,1056,192,1152,208C1248,224,1344,192,1392,176L1440,160L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
        />
        <View style={styles.signInContainer}>
          <Text
            style={styles.signInLabel}
            status='control'
            category='h4'>
            Oturum Aç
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
            autoCompleteType={'email'}
            autoCapitalize={'none'}
            label='E-POSTA'
            placeholder='Email'
            onChangeText={(value => setEmail(value))}
          />
          <Input
            style={styles.passwordInput}
            secureTextEntry={true}
            autoCapitalize={'none'}
            placeholder='****'
            label='ŞİFRE'
            onChangeText={(value => setPassword(value))}
          />
        </View>

       
        <SingInBtn></SingInBtn>


        <View style={{flexDirection:'row', justifyContent:'center'}}>
         {Platform.OS == 'android' && <FacebookAuthBtn></FacebookAuthBtn>}
          <GoogleAuthBtn></GoogleAuthBtn>
         {Platform.OS == 'ios' && <AppleAuthBtn></AppleAuthBtn>}
        </View>
       
        <View style={styles.forgotPassworContainer}>
          <Pressable onPress={onForgotPassButtonPress}>
            <Text style={styles.forgotPasswordText}>Şifremi unuttum</Text>
          </Pressable>
        </View>
      </View>
    </KeyboardView>
  );
}

export default Login;

/* Styles */
const styles = StyleSheet.create({
  svgCurve: {
    position: 'absolute',
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height
  },
  container: {
    flex: 1,
    paddingVertical: 10,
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
    marginTop:100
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
    marginBottom: 10,
    marginTop:10,
    color:'#666'
  },
  logoContainer: {
    alignItems: 'center',
    justifyContent: 'center'
  },
  logo: {
    width:100,
    height:100
  },
  pressableBtn: {
    marginTop:10,
    justifyContent:'center',
    alignContent:'center',
  },
});

