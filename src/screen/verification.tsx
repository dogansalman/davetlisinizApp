import React from 'react';
import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { Button, Input, Text } from '@ui-kitten/components';
import { ImageOverlay } from '../components/image-overlay.component';
import { PhoneIcon } from '../components/icons';
import { KeyboardAvoidingView } from '../components/keyboard-awarescroll';
import {SpinnerLoader} from '../components/spinnerloader';
import UserAuth from '../services/user-auth';
import {showToastr} from '../services/toastr'
import UserContext from '../components/context';

export default class extends React.Component {

    static contextType = UserContext

    constructor(props) {
      
        super(props);
        this.state = {
            'verification_code': '',
            'showSpinner': false
        }
    }

    userAuth = new UserAuth();

    onVerificationButtonPress = (): void => {

      if(!this.state.verification_code) {
        showToastr('Doğrulama kodunu giriniz.', 'error')
        return;
      }
       // OTP validity date check
      this.setState({showSpinner: true})
        
      
      this.userAuth.Verify(this.state.verification_code)
      .then(() => {
        showToastr('Hesabınız doğrulandı.', 'success')
      })
      .catch((err) => {
        this.setState({showSpinner: false})
        showToastr(err, 'error')
      })
    };

    onLogOutButtonPress = (): void => {    
      this.setState({showSpinner: true})
      this.userAuth.LogOut().then(() => {
        this.setState({showSpinner: false})
      }).finally(() => this.setState({showSpinner: false}))
    }

    onReSendButtonPress = (): void => {
     this.setState({"showSpinner": true})
      this.userAuth.reSendOTP().then(() => {
        
        setTimeout(() => {
          this.setState({"showSpinner": false})
          showToastr('Doğrulama kodu gönderildi.', 'success')
        }, 3000)
      
      })
      .catch(err => {
        this.setState({"showSpinner": false})
        showToastr(err, 'error')
      })

    }
  
    render() {
      const { visible, setVisible } = this.context
        return (
            <KeyboardAvoidingView>
              <ImageOverlay
                style={styles.container}
                source={require('../assets/images/image-background.png')}>
               
               <Button
                  onPress={() => {
                    const spinnerState = { visible: true }
                    setVisible(spinnerState)
      
                    console.log(spinnerState)
                  }}
                >
                  Update User
                </Button>
                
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
                    size='large'
                    status='control'
                    keyboardType={'numeric'}
                    placeholder='Onay Kodu'
                    accessoryRight={PhoneIcon}
                    onChangeText={(value) => this.setState({'verification_code': value})}
                  />
                </View>
                <Button
                  size='giant'
                  onPress={(navigation) => this.onVerificationButtonPress(navigation)}>
                  DOĞRULA
                </Button>

                <TouchableOpacity style={styles.tinyButtonContainer}  activeOpacity={.8} onPress={this.onReSendButtonPress}>
                  <Text style={styles.tinyButton}>Doğrulama kodunu tekrar gönder</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.tinyButtonContainer}  activeOpacity={.8} onPress={this.onLogOutButtonPress}>
                  <Text style={styles.tinyButton}>Oturumu Kapat</Text>
                </TouchableOpacity>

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
    tinyButtonContainer: {
      alignItems: 'center',
      marginTop:10,
      padding:5
    },
    tinyButton: {
      color:'#d5d5d5',
      fontSize: 14,
      marginVertical: 0
    }
  });
  