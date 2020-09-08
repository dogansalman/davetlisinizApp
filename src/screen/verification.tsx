import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, Input, Text } from '@ui-kitten/components';
import { ImageOverlay } from '../components/image-overlay.component';
import { PhoneIcon } from '../components/icons';
import { KeyboardAvoidingView } from '../components/keyboard-awarescroll';
import {SpinnerLoader} from '../components/spinnerloader';
import ModelUser from '../model/model-user';


export default class extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            'verification_code': '',
            'showSpinner': false
        }
       
    }
   

    onVerificationButtonPress = (props): void => {
      props.navigation.navigate('Home')
        // TODO navigation 
        // OTP validity date check

      // this.setState({showSpinner: true})
      // const modelUser = new ModelUser();      
      
      // modelUser.Verify(this.state.verification_code)
      // .then(() => {
      //   props.navigation.navigate('Home')
        
      // })
      // .catch((err) => {
      //   this.setState({showSpinner: false})
      //   alert(err);
      // })
    
    };
  
    render() {
      
        return (
            <KeyboardAvoidingView>
              <ImageOverlay
                style={styles.container}
                source={require('../assets/images/image-background.png')}>
                <Text
                  style={styles.verificationLabel}
                  category='h2'
                  status='control'>
                  Telefon Numaranızı Doğrulayın !
                </Text>
                <Text
                  style={styles.enterCodeLabel}
                  status='control'>
                  Lütfen doğrulama kodunuzu giriniz.
                </Text>
                <View style={styles.formContainer}>
                  <Input
                    status='control'
                    placeholder='Onay Kodu'
                    accessoryRight={PhoneIcon}
                    onChangeText={(value) => this.setState({'verification_code': value})}
                  />
                  <Button style={styles.resend} size='tiny' appearance='ghost' status='basic'> Doğrulama kodunu tekrar gönder </Button>
                </View>
                <Button
                  size='giant'
                  onPress={() => this.onVerificationButtonPress(this.props)}>
                  DOĞRULA
                </Button>
              </ImageOverlay>
              <SpinnerLoader visible={this.state.showSpinner} />
            </KeyboardAvoidingView>
          );
    }
  
  };
  
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      paddingHorizontal: 16,
      paddingVertical: 24,
    },
    formContainer: {
      flex: 1,
      justifyContent: 'space-between',
      marginTop: 24,
    },
    verificationLabel: {
      zIndex: 1,
      alignSelf: 'center',
      marginTop: 24,
    },
    enterCodeLabel: {
      zIndex: 1,
      alignSelf: 'center',
      marginTop: 64,
    },
    resend: {
      color:'white',
      marginVertical: 20
    }
  });
  