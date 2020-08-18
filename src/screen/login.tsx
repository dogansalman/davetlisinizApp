import React from 'react';
import {StyleSheet, View, Image } from 'react-native';
import {Button, Input, Text } from '@ui-kitten/components';
import {ImageOverlay} from '../components/image-overlay.component';
import {ArrowForwardIcon, FacebookIcon, GoogleIcon, TwitterIcon } from '../components/icons';
import {KeyboardView} from '../components/keyboard-view';
import * as firebase from 'firebase';

export const Login =  ({ navigation }): React.ReactElement => {

  const [email, setEmail] = React.useState<string>();
  const [password, setPassword] = React.useState<string>();

  const onSignInButtonPress = (): void => {
    firebase.auth().signInAnonymously()
    .then(() => {
      console.log("auth in anonymously");
      navigation && navigation.navigate('Home')
    }).catch(error => {
      if (error.code === 'auth/operation-not-allowed') {
        console.log('Enable anonymous in your firebase console.');
      }
      console.log(error);
    })
    
  };

  const onSignUpButtonPress = (): void => {
    navigation && navigation.navigate('Signup');
  };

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
            onPress={onSignUpButtonPress}>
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
            value={email}
            onChangeText={setEmail}
          />
          <Input
            style={styles.passwordInput}
            secureTextEntry={true}
            placeholder='****'
            label='ŞİFRE'
            status='control'
            value={password}
            onChangeText={setPassword}
          />
        </View>
        <Button
          status='control'
          size='large'
          onPress={onSignInButtonPress}>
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
};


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

