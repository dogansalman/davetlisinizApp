import React, {useState, useContext, useCallback} from 'react';
import { View, StyleSheet, Linking, SafeAreaView} from 'react-native';
import {KeyboardView} from '../../components/keyboard-view';
import {LoaderContext} from '../../components/loader-context';
import {showToastr} from '../../services/toastr';
import { Button, Input, Text } from '@ui-kitten/components';
import { ImageOverlay } from '../../components/image-overlay.component';
import {ArrowForwardIconOutline } from '../../components/icons';
import {forgotPassword} from '../../services/user-auth';
import {isValidEmail} from '../../components/textfield';

export const ForgotPassScreen = (props) => {

  const {setVisible} = useContext(LoaderContext);
  const [email, setEmail] = useState(null);

  const onSignInButtonPress = (navigation): void => {
    navigation && navigation.navigate('Login');
  };

  const OpenURLButton = ({ url, children }) => {
    const handlePress = useCallback(async () => {
      // Checking if the link is supported for links with custom URL scheme.
      const supported = await Linking.canOpenURL(url);
  
      if (supported) {
        // Opening the link with some app, if the URL scheme is "http" the web link should be opened
        // by some browser in the mobile
        await Linking.openURL(url);
      } else {
       
      }
    }, [url]);
  
    return <Button appearance='ghost'status='control' onPress={handlePress}>
          {children}
        </Button>
      
    
  };

  const onSendPassEmail = () => {
    const is_invalid_email = isValidEmail(email);
    if(is_invalid_email) {
      showToastr(is_invalid_email[0],'error');
      return;
    }
    setVisible(true)
     forgotPassword(email).then(r => {
       setEmail('');
      showToastr('Şifre yenileme iletisi gönderildi.','success');
     }).catch(er => {
      showToastr('E-posta adresi bulunamadı.','error');
     }).finally(() => setVisible(false))
   }

  return (
    <KeyboardView style={styles.containerBackground}>
      {/* <ImageOverlay style={styles.container} source={require('../../assets/images/image-background.png')}> */}
        <View style={styles.forgotContainer}>
          <Text
            style={styles.forgotLabel}
            category='h4'
            status='control'>
            ŞİFREMİ UNUTTUM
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

      <View style={[styles.formContainer]}>
        <View>
          <Text style={styles.innerText}>Hesabınız ile ilişkili e-posta adresinize şifre yenileme iletisi gönderilecektir. </Text>
        </View>

        <View style={styles.messageTextContainer}>
          <Text style={styles.innerText}>Lütfen e-posta adresinizi belirtiniz.</Text>
        </View>

        <Input  autoCapitalize='none' autoCorrect={false} value={email} autoCompleteType='email' label='E-POSTA' placeholder='Email' status='control' onChangeText={(value => setEmail(value))}/>
        <Button style={styles.signUpButton} size='large' onPress={onSendPassEmail}> TAMAM </Button>
      </View>

      <View>
        <Text style={styles.innerText}>Hesabınıza erişim ile ilgili sorun yaşıyorsanız lütfen iletişime geçin.</Text>
        <OpenURLButton url={"http://www.google.com"}>Hesap Yardım</OpenURLButton>
      </View>

      {/* </ImageOverlay> */}
    </KeyboardView>
  )
}

/* Styles */
const styles = StyleSheet.create({
  containerBackground: {
    flex: 1,
    backgroundColor: '#1D1D1D',
    paddingVertical: 24,
    paddingHorizontal: 16,
    flexDirection: 'column',
  },
  container: {
    flex: 1,
    paddingVertical: 24,
    paddingHorizontal: 16
  },
  forgotContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 32,
  },
  socialAuthHintText: {
    alignSelf: 'center',
    marginBottom: 16,
  },
  formContainer: {
    flex:1,
    marginTop: 70,
    paddingHorizontal: 16,
  },
  forgotLabel: {
    flex: 1,
  },
  innerText: {
    color:'#fff',
    marginTop:10,
    marginBottom:10
  },

  signInButton: {
    flexDirection: 'row-reverse',
    paddingHorizontal: 0,
  },
  signUpButton: {
    marginTop: 24,
  },
  messageTextContainer: {
    marginBottom:20
  }

})
export default ForgotPassScreen

