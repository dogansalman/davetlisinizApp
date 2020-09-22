import React from 'react';
import { ScrollView, View, StyleSheet, Alert } from 'react-native';
import { Button, Layout,  Divider, Text, Icon } from '@ui-kitten/components';
import * as firebase from 'firebase';
import {KeyboardView} from '../components/keyboard-view';
import SpinnerLoader from '../components/spinnerloader';
import {TextField} from '../components/textfield';
import {Validation} from '../components/validation';
import {showToastr} from '../services/toastr'
import UserAuth from '../services/user-auth';

export default class ChangePhone extends React.Component {


    userAuth = new UserAuth();
    componentDidMount() {
      this.setState({'showSpinner': true})
      firebase.firestore().collection('users').doc(firebase.auth().currentUser.uid).get()
      .then(snapshot => {
        this.setState({'phone': snapshot.get(new firebase.firestore.FieldPath('phone'))});
        this.setState({'showSpinner': false})
      }).catch(err => this.setState({'showSpinner': false}))
    }

    onChangePhoneButtonPress = (): void => {
      Validation([
        {phone: this.state.phone}
      ])
      .then(() => {
        this.setState({'showSpinner': true})
        this.userAuth.changePhone(this.state.phone).then(() => {
          this.setState({'showSpinner': false})
          showToastr('Numaranız güncellendi', 'success')

        }).catch(err =>  {
            this.setState({'showSpinner': false})
            showToastr(err, 'error')
          })
      }).catch(err => {
        showToastr(err, 'error')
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
              onChangeText={value => this.setState({'phone': value})}
              placeholder={"5xxxxxxxx"}
              autoCapitalize={'words'}
              value={this.state.phone}
              keyboardType={'numeric'}/>     
            </View>
            <SpinnerLoader visible={this.state.showSpinner}></SpinnerLoader>
          </ScrollView>
          <View style={styles.footerContainer}>
            <Button
                style={styles.doneButton}
                onPress={this.onChangePhoneButtonPress}>
                TAMAM
            </Button>
          </View>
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
        marginTop:30,
        padding: 5,
        backgroundColor: '#ffffff',
      },
      doneButton: {
        marginTop: 24,
      },
      footerContainer: {
        padding:16,
        backgroundColor:'white'
      }
    })