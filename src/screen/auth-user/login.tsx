import React, {useEffect, useState, useContext} from 'react';
import {StyleSheet, View, Image, Pressable} from 'react-native';
import {Button, Input, Text} from '@ui-kitten/components';
import {ImageOverlay} from '../../components/image-overlay.component';
import {
  ArrowForwardIcon,
  FacebookIcon,
  GoogleIcon,
} from '../../components/icons';
import {KeyboardView} from '../../components/keyboard-view';
import * as firebase from 'firebase';
import {showToastr} from '../../services/toastr';
import {LoaderContext} from '../../components/loader-context';

import {
  statusCodes,
  GoogleSigninButton,
  GoogleSignin,
} from '@react-native-google-signin/google-signin';
import {GenerateOTP} from 'src/services/user-auth';

export const Login = (props) => {
  const onSignUpButtonPress = (props): void => {
    props.navigation.navigate('Signup');
  };
  const onForgotPassButtonPress = (): void => {
    props.navigation.navigate('Forgot');
  };

  const {setVisible} = useContext(LoaderContext);
  const [email, setEmail] = useState(null);
  const [password, setPassword] = useState(null);

  const googleSignInHandler = async () => {
    const last_valid_time = firebase.firestore.Timestamp.now().toDate();
    last_valid_time.setMinutes(last_valid_time.getMinutes() + 4);
    return new Promise(async (resolve, reject) => {
      try {
        await GoogleSignin.hasPlayServices();
        const userInfo = await GoogleSignin.signIn();
        const credential = firebase.auth.GoogleAuthProvider.credential(
          userInfo.idToken,
        );
        const authResult = await firebase
          .auth()
          .signInWithCredential(credential);
        const user = {
          id: authResult.user.uid,
          email: userInfo.user.email,
          firstname: userInfo.user.givenName,
          lastname: userInfo.user.familyName,
          //phone: userInfo.user,
          created_at: firebase.firestore.FieldValue.serverTimestamp(),
          last_login: firebase.firestore.FieldValue.serverTimestamp(),
          otp_no: GenerateOTP(),
          otp_last_validity: last_valid_time,
          photo: null,
          verificated: false,
          public_to_invitation: false,
        };
        const savedUser = await firebase
          .firestore()
          .collection('users')
          .where('id', '==', authResult.user.uid);
        if (!savedUser) {
          firebase
            .firestore()
            .collection('users')
            .doc(authResult.user.uid)
            .set(user)
            .then((r) => resolve(user));
        }
      } catch (error) {
        reject(error);
      }
    });
  };

  const onSignInButtonPress = (): void => {
    if (!email || !password) return;
    setVisible(true);

    firebase
      .auth()
      .signInWithEmailAndPassword(email, password)
      .then((u) => {})
      .catch((err) => {
        setVisible(false);
        switch (err.code) {
          case 'auth/network-request-failed':
            showToastr('İsteğiniz zaman aşımına uğradı', 'error');
            break;
          case 'auth/too-many-requests':
            showToastr('Giriş denemesi limiti aşıldı', 'info');
            break;
          case 'auth/invalid-email':
            showToastr('Geçersiz e-posta adresi', 'info');
            break;
          case 'auth/wrong-password':
            showToastr('E-posta veya şifre bilgisi geçersiz', 'info');
            break;
          case 'auth/user-not-found':
            showToastr('E-posta veya şifre bilgisi geçersiz', 'info');
            break;
          default:
            console.log(err);
            showToastr(err.message, 'error');
        }
      })
      .finally(() => setVisible(false));
  };

  useEffect(() => {
    setVisible(false);
  }, []);

  return (
    <KeyboardView>
      <ImageOverlay
        style={styles.container}
        source={require('../../assets/images/image-background.png')}>
        <View style={styles.signInContainer}>
          <Text style={styles.signInLabel} status="control" category="h4">
            OTURUM AÇ
          </Text>
          <Button
            style={styles.signUpButton}
            appearance="ghost"
            status="control"
            size="giant"
            accessoryLeft={ArrowForwardIcon}
            onPress={() => onSignUpButtonPress(props)}>
            KAYIT
          </Button>
        </View>

        <View style={styles.formContainer}>
          <View style={styles.logoContainer}>
            <Image
              style={styles.logo}
              source={require('../../assets/images/image-app-icon.png')}></Image>
          </View>

          <Input
            label="E-POSTA"
            placeholder="Email"
            status="control"
            onChangeText={(value) => setEmail(value)}
          />
          <Input
            style={styles.passwordInput}
            secureTextEntry={true}
            placeholder="****"
            label="ŞİFRE"
            status="control"
            onChangeText={(value) => setPassword(value)}
          />
        </View>

        <Button size="large" onPress={() => onSignInButtonPress()}>
          {' '}
          OTURUM AÇ{' '}
        </Button>
        <Button
          size="large"
          style={styles.facebookLogin}
          accessoryLeft={FacebookIcon}>
          {' '}
          FACEBOOK İLE OTURUM AÇ{' '}
        </Button>
        <GoogleSigninButton
          style={styles.facebookLogin}
          size={GoogleSigninButton.Size.Wide}
          color={GoogleSigninButton.Color.Dark}
          onPress={() => googleSignInHandler}
        />
        <View style={styles.forgotPassworContainer}>
          <Pressable onPress={onForgotPassButtonPress}>
            <Text style={styles.forgotPasswordText}>Şifremi unuttum</Text>
          </Pressable>
        </View>
      </ImageOverlay>
    </KeyboardView>
  );
};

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
    marginTop: 16,
    color: '#fff',
  },
  logoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 100,
    height: 100,
  },
  facebookLogin: {
    marginTop: 20,
    backgroundColor: '#3b5998',
    borderColor: '#3b5998',
  },
});
