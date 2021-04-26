import React, {useEffect, useState, useContext} from 'react';
import {StyleSheet, View, Image, Pressable, Alert } from 'react-native';
import {Button, Input, Text } from '@ui-kitten/components';
import {ImageOverlay} from '../../components/image-overlay.component';
import {ArrowForwardIcon, FacebookIcon, GoogleIcon } from '../../components/icons';
import {KeyboardView} from '../../components/keyboard-view';
import * as firebase from 'firebase';
import {showToastr} from '../../services/toastr';
import {LoaderContext} from '../../components/loader-context';

import {facebookAuth, googleAuth} from '../../services/user-auth';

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
      <Pressable  style={({ pressed }) => [ {backgroundColor: pressed  ? '#4767a8'  : '#3b5998'}, styles.pressableBtn]} onPress={facebookAuth}>
        <View style={{flexDirection:'row', height:50, alignSelf:'center'}}>
          <View style={{alignSelf:'center', width:40}}>
            <FacebookIcon fill={'#fff'} width={30} height={30}></FacebookIcon>
          </View>
          <View style={{alignSelf:'center', width:190}}>
            <Text category='p1'  style={{color:'#fff', fontWeight:'bold'}}> Facebook ile Oturum Aç </Text>
          </View>
        </View>
      </Pressable>
    );
  }

  const GoogleAuthBtn = (): React.ReactElement  => {
    return (
      <Pressable  style={({ pressed }) => [ {backgroundColor: pressed  ? '#717171'  : '#666'}, styles.pressableBtn]} onPress={googleAuth}>
        <View style={{flexDirection:'row', height:50, alignSelf:'center'}}>
          <View style={{alignSelf:'center', width:40}}>
            <GoogleIcon fill={'#fff'} width={25} height={25}></GoogleIcon>
          </View>
          <View style={{alignSelf:'center', width:190}}>
            <Text category='p1'  style={{color:'#fff', fontWeight:'bold'}}> Google ile Oturum Aç </Text>
          </View>
        </View>
      </Pressable>
    );
  }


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

       
        <SingInBtn></SingInBtn>
        <FacebookAuthBtn></FacebookAuthBtn>
        <GoogleAuthBtn></GoogleAuthBtn>

       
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
  pressableBtn: {
    marginTop:20,
    justifyContent:'center',
  },
});

