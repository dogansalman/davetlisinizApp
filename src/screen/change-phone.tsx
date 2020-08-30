import React from 'react';
import { ScrollView, View, StyleSheet, Alert } from 'react-native';
import { Button, Layout,  Divider, Text, Icon } from '@ui-kitten/components';
import { ProfileSetting } from '../components/profile-setting.component';
import { ProfileAvatar } from '../components/profile-avatar.component';
import * as firebase from 'firebase';
import {KeyboardView} from '../components/keyboard-view';
import {SpinnerLoader} from '../components/spinnerloader';
import {TextField} from '../components/textfield';
import {Validation} from '../components/validation';




const onChangePhoneButtonPress = (): void => {
  Validation([
    {required: this.state.firstname},
    {required: this.state.lastname},
    {email: this.state.email},
    {password: this.state.password},
    {password: this.state.password_reply},
    {gsm: this.state.gsm}
  ])
  .then(r => {
  }).catch(err => {
    Alert.alert("Bir sorun oldu ! Tekrar deneyin.")
  })
}
export default class ChangePhone extends React.Component {

    componentDidMount() {
      firebase.firestore().collection('users').doc(firebase.auth().currentUser.uid).get()
      .then(snapshot => {
        this.setState({'phone': snapshot.get(new firebase.firestore.FieldPath('phone'))})
      })
    }
    constructor(props) {
        super(props)
        this.state = {
          'showSpinner': false,
          'phone': ''
        };
    }
    render() {
        return (
          <KeyboardView >
          <ScrollView
            style={styles.container}
            contentContainerStyle={styles.contentContainer}>
            <Layout
              style={styles.layoutSection}
              level='1'>
              <View style={styles.description}>
                
              
              <Text category="h5">Unutmayın !</Text>
              <Text category="s1">GSM numaranızı değiştirdiğinizde gönderilen onay kodu ile gsm numarasının size ait olduğunu onaylamanız gerekmektedir. </Text>
              
              </View>
            </Layout>
            <Divider style={{marginTop:40}}></Divider>
            <View style={[styles.formContainer]}>
    
            <TextField
              label={"GSM"}
              validate={'gsm'}
              val={this.state.phone}
              value={this.state.phone}
              placeholder={'GSM No'}
              autoCapitalize={'words'}
              keyboardType={'numeric'}
              onChangeText={value => this.setState({'phone': value})}/>
    
            <Divider></Divider>
            <Button
              style={styles.doneButton}
              onPress={onChangePhoneButtonPress}>
              TAMAM
            </Button>
            </View>
            <SpinnerLoader visible={this.state.showSpinner} />
          </ScrollView>
          </KeyboardView>
        );
      }
    };
    
    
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
        marginTop: 48,
        paddingHorizontal: 16,
      },
      description: {
        flex: 1,
        marginHorizontal: 8,
        padding: 5,
        backgroundColor: '#ffffff',
      },
      doneButton: {
        marginTop: 24,
      }
    })