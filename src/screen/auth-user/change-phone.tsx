import React, {useState, useContext, useEffect} from 'react';
import { View, StyleSheet, SafeAreaView } from 'react-native';
import { Button, Layout, Text } from '@ui-kitten/components';
import {KeyboardView} from '../../components/keyboard-view';
import {LoaderContext} from '../../components/loader-context';
import {TextField} from '../../components/textfield';
import {Validation} from '../../components/validation';
import {showToastr} from '../../services/toastr'
import {changePhone, logOut} from '../../services/user-auth';
import { UserProfileContext } from '../../components/profile-context';
import {ScreenHeader} from '../../components/screen-header'   

export const ChangePhoneScreen = ({navigation}) => {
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
      {phone: phone}
    ])
    .then(() => {
      setVisible(true)
      changePhone(phone).then(() => {
        setVisible(false)
        navigation.navigate('Verification', {screen: 'Verification'});
        showToastr('Numaranız güncellendi', 'success')
      })
    }).catch(err => {
      showToastr(err, 'error')
      setVisible(false)
    })
  }

  useEffect(() => {
    setPhone(profile.phone)
    setVisible(false);
    
    return () => {}
 
  }, [navigation])

  return (
      <SafeAreaView style={{flex:1, backgroundColor:'#fff'}}>
        <ScreenHeader title="Gsm Numarası Değiştir" backPress={navigation.goBack}></ScreenHeader>
        <KeyboardView>
          <View
            style={styles.container}>
            <Layout style={styles.layoutSection} level='1'></Layout>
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
      
        </KeyboardView>
 
      </SafeAreaView>
  );
}
  
  /* Styles */
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#fff',
      paddingBottom: 14,
    },
    layoutSection: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 16,
      marginTop:10
    },
    formContainer: {
      marginTop: 0,
      marginBottom:10,
      paddingHorizontal: 16,
    },
    description: {
      flex: 1,
      marginHorizontal: 8,
      marginTop:10,
      padding: 5,
      backgroundColor: '#fff',
    },
    textHeader: {
      color:'#fff',
      marginBottom:20
    },
    doneButton: {
      marginTop: 24,
    },
    footerContainer: {
      padding:16,
      backgroundColor: '#fff',
    },
    text: {
      margin: 2,
      color:'#666',
    },
    alternativeContainer: {
      borderRadius: 4,
      marginVertical: 2,
      backgroundColor:'#fff',
      padding:10,
 
    },
    tinyButtonContainer: {
      alignItems: "center",
      marginTop: 10,
      padding: 5,
    },
    tinyButton: {
      color: "#d5d5d5",
      fontSize: 14,
      marginVertical: 0,
    },
  })
  

  export default ChangePhoneScreen;