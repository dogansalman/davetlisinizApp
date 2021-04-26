import React, {useState, useContext, useEffect} from 'react';
import { View, StyleSheet, Dimensions} from 'react-native';
import { Button, Text, Input } from '@ui-kitten/components';
import {LoaderContext} from '../../components/loader-context';
import {Validation} from '../../components/validation';
import {showToastr} from '../../services/toastr'
import {changePhone, logOut} from '../../services/user-auth';
import {ArrowForwardIconOutline} from '../../components/icons'
import { UserProfileContext } from '../../components/profile-context';
import {KeyboardView} from '../../components/keyboard-view';
import {WavyHeader} from '../../components/wavy-header';

export const PhoneScreen = ({navigation}) => {
  const {setVisible} = useContext(LoaderContext)
  const {profile} = useContext(UserProfileContext);
  const [phone, setPhone] = useState(null)
  
  const onLogOutButtonPress = (): void => {
    setVisible(true)
      logOut()
      .then(() => {
        setVisible(false)
      })
      .finally(() => setVisible(false));
  };

  const onChangePhoneButtonPress = (): void => {
    Validation([
      {gsm: phone}
    ])
    .then(() => {
      setVisible(true)
      changePhone(phone).then(() => {
        showToastr('Numaranız güncellendi', 'success')
        navigation.navigate('Verification', {screen: 'Verification'});
        setVisible(false)
      }).catch(err =>  {
        setVisible(false)
          showToastr(err, 'error')
        })
    }).catch(err => {
      showToastr(err, 'error')
      setVisible(false)
    })
  }

  useEffect(() => {
    setPhone(profile.phone)
    setVisible(false);   
 
  }, [navigation])


  return (
    
    <KeyboardView style={styles.containerBackground}>
      <WavyHeader
        customStyles={styles.svgCurve}
        customHeight={160}
        customTop={130}
        customBgColor="#EE5253"
        customWavePattern="M0,96L48,112C96,128,192,160,288,186.7C384,213,480,235,576,213.3C672,192,768,128,864,128C960,128,1056,192,1152,208C1248,224,1344,192,1392,176L1440,160L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
        />
     

      <View style={styles.headerContainer}>
          <Text
            style={styles.headLabel}
            category='h4'
            status='control'>
            GSM NO DOĞRULAMA
          </Text>
          <Button
            style={styles.logoutButton}
            appearance='ghost'
            status='control'
            size='medium'
            onPress={onLogOutButtonPress}
            accessoryLeft={ArrowForwardIconOutline}>
            ÇIKIŞ
          </Button>
        </View>

      <View style={[styles.formContainer]}>
        <View>
          <Text style={styles.innerText}>Hesabınız ile ilişkili GSM numaranıza doğrulama kodu gönderilecektir. Lütfen geçerli gsm numaranızı belirtiniz. </Text>
        </View>

        <View style={styles.messageTextContainer}>
          <Text style={styles.innerText}>Lütfen gsm numaranızı gsm numaranızı belirtiniz.</Text>
        </View>

        <Input maxLength={10}  autoCapitalize='none' autoCorrect={false} value={phone} keyboardType='numeric' label='Gsm Numarası' placeholder='534xxxxxxx' onChangeText={(value => setPhone(value))}/>
        <Button style={styles.signUpButton} size='large' onPress={onChangePhoneButtonPress}>TAMAM</Button>
      </View>

      <View>
        <Button appearance='ghost'status='control'>Doğrulama kodunu tekrar gönder</Button>
      </View>
    </KeyboardView>
  )
}
 
const styles = StyleSheet.create({
  svgCurve: {
    position: 'absolute',
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height
  },
  containerBackground: {
    flex: 1,
    backgroundColor: '#fff',
    flexDirection: 'column',
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 16,
    marginTop: 32,
  },
  formContainer: {
    flex:1,
    marginTop:100,
    paddingHorizontal: 16,
  },
  headLabel: {
    flex: 1,
  },
  innerText: {
    color:'#666',
    marginTop:10,
    marginBottom:10
  },

  logoutButton: {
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
 

  export default PhoneScreen;