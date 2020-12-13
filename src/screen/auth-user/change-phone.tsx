import React, {useState, useContext, useEffect} from 'react';
import { ScrollView, View, StyleSheet } from 'react-native';
import { Button, Layout,  Divider, Text } from '@ui-kitten/components';
import * as firebase from 'firebase';
import {KeyboardView} from '../../components/keyboard-view';
import {LoaderContext} from '../../components/loader-context';
import {TextField} from '../../components/textfield';
import {Validation} from '../../components/validation';
import {showToastr} from '../../services/toastr'
import {changePhone} from '../../services/user-auth';

export const ChangePhoneScreen = (): React.ReactElement => {
  const {setVisible} = useContext(LoaderContext)
  const [phone, setPhone] = useState(null)

  const onChangePhoneButtonPress = (): void => {
    Validation([
      {phone: phone}
    ])
    .then(() => {
      setVisible(true)
      changePhone(phone).then(() => {
        showToastr('Numaranız güncellendi', 'success')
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
    setVisible(true)

    firebase.firestore().collection('users').doc(firebase.auth().currentUser.uid).get()
    .then(snapshot => {
      setPhone(snapshot.get(new firebase.firestore.FieldPath('phone')))
      setVisible(false)
    }).catch(err => setVisible(false))

  }, [])

  return (
    <KeyboardView >
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}>
      <Layout
        style={styles.layoutSection}
        level='1'>
          
      </Layout>
      <View style={styles.alternativeContainer}>
            <Text style={styles.text} appearance='alternative'>
              GSM numaranızı değiştirdiğinizde gönderilen onay kodu ile gsm numarasının size ait olduğunu onaylamanız gerekmektedir.
            </Text>
      </View>

      <View style={[styles.formContainer]}>
      <Divider style={{marginTop:20, marginBottom:20}}></Divider>
      <TextField
        label={"GSM"}
        validate={'gsm'}
        val={phone}
        onChangeText={value => setPhone(value)}
        placeholder={"5xxxxxxxx"}
        autoCapitalize={'words'}
        value={phone}
        keyboardType={'numeric'}/>     
      </View>
    </ScrollView>
    <View style={styles.footerContainer}>
      <Button
          style={styles.doneButton}
          onPress={onChangePhoneButtonPress}>
          TAMAM
      </Button>
    </View>
    </KeyboardView>
  );
}
  /* Styles */
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#ffffff',
    },
    contentContainer: {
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
      backgroundColor: '#fff',
    },
    doneButton: {
      marginTop: 24,
    },
    footerContainer: {
      padding:16,
      backgroundColor:'white'
    },
    text: {
      margin: 2,
      color: '#666'
    },
    alternativeContainer: {
      borderRadius: 4,
      marginVertical: 2,
      backgroundColor: '#fff',
      paddingTop:30,
      padding:10,
      height:120,
      marginTop:50
    }
  })

  export default ChangePhoneScreen;