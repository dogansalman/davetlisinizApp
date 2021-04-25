import React, {useState, useContext, useEffect} from 'react';
import { View, StyleSheet } from 'react-native';
import { Button, Layout,  Divider, Text } from '@ui-kitten/components';
import {LoaderContext} from '../../components/loader-context';
import {TextField} from '../../components/textfield';
import {Validation} from '../../components/validation';
import {showToastr} from '../../services/toastr'
import {changePhone} from '../../services/user-auth';
import { UserProfileContext } from '../../components/profile-context';

export const ChangePhoneScreen = ({navigation}) => {
  const {setVisible} = useContext(LoaderContext)
  const {profile} = useContext(UserProfileContext);
  const [phone, setPhone] = useState(null)
  
  const onChangePhoneButtonPress = (): void => {
    Validation([
      {phone: phone}
    ])
    .then(() => {
      setVisible(true)
      changePhone(phone).then(() => {
        showToastr('Numaranız güncellendi', 'success')
        console.log('NAVIGATE VERIFICATION')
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
    if(!profile.phone) {
      navigation && navigation.setOptions({ headerShown: false })
    } else {
      navigation && navigation.setOptions({ headerShown: true })
    }
    
  }, [navigation])


  // When added phone
  useEffect(() => {
    if(profile.phone) {
     // navigation.navigate('Verification', {screen: 'Verification'});
    }
  }, [profile])




  /* Styles */
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: profile.phone ? '#fff' : '#232323',
      paddingBottom: 24,
    },
    layoutSection: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 16,
      marginTop:30
    },
    formContainer: {
      marginTop: 0,
      marginBottom:10,
      paddingHorizontal: 16,
    },
    description: {
      flex: 1,
      marginHorizontal: 8,
      marginTop:30,
      padding: 5,
      backgroundColor: profile.phone ? '#fff' : '#232323',
    },
    textHeader: {
      color: profile.phone ? '#232323' : '#fff',
      marginBottom:20
    },
    doneButton: {
      marginTop: 24,
    },
    footerContainer: {
      padding:16,
      backgroundColor: profile.phone ? '#fff' : '#232323',
    },
    text: {
      margin: 2,
      color: profile.phone ? '#666' : '#fff',
    },
    alternativeContainer: {
      borderRadius: 4,
      marginVertical: 2,
      backgroundColor: profile.phone ? '#fff' : '#232323',
      paddingTop:30,
      padding:10,
      height:120,
      marginTop:50,
      marginBottom:20
    }
  })
  
  return (
    <View style={{flex:1}}>
    <View
      style={styles.container}>
      <Layout
        style={styles.layoutSection}
        level='1'>
          
      </Layout>
      <View style={styles.alternativeContainer}>
            {!profile.phone && <Text category='h3' style={styles.textHeader}>Numaranızı Kaydedin ve Doğrulayın</Text>}

            <Text style={styles.text} appearance='alternative'>
              {profile.phone ?  'GSM numaranızı değiştirdiğinizde gönderilen onay kodu ile gsm numarasının size ait olduğunu onaylamanız gerekmektedir.': 'Lütfen gsm numaranızı kayıt edin ve doğrulayın.'}
              
            </Text>
      </View>

      <View style={[styles.formContainer, {marginTop:50}]}>
      
      <TextField
        label={"GSM"}
        validate={'gsm'}
        val={phone}
        onChangeText={value => setPhone(value)}
        placeholder={"5xxxxxxxx"}
        autoCapitalize={'words'}
        value={phone}
        maxlen={10}
        keyboardType={'numeric'}/>    
      </View>
    </View>
    <View style={styles.footerContainer}>
      <Button disabled={!phone || phone.length != 10}
          style={styles.doneButton}
          onPress={onChangePhoneButtonPress}>
          TAMAM
      </Button>
    </View>
    </View>
  );
}
  

  export default ChangePhoneScreen;