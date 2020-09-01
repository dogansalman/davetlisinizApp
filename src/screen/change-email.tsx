import React from 'react';
import { ScrollView, View, StyleSheet, Alert } from 'react-native';
import { Button, Layout,  Divider, Text, Icon } from '@ui-kitten/components';
import * as firebase from 'firebase';
import {KeyboardView} from '../components/keyboard-view';
import {SpinnerLoader} from '../components/spinnerloader';
import {TextField} from '../components/textfield';
import {Validation} from '../components/validation';

const onChangeEmailButtonPress = (): void => {
  Validation([
    {email: this.state.email},
  ])
  .then(r => {
  }).catch(err => {
    Alert.alert("Bir sorun oldu ! Tekrar deneyin.")
  })
}
export default class ChangeEmail extends React.Component {

    componentDidMount() {
      this.setState({'showSpinner': true})
      firebase.firestore().collection('users').doc(firebase.auth().currentUser.uid).get()
      .then(snapshot => {
        this.setState({'email': snapshot.get(new firebase.firestore.FieldPath('email'))})
        this.setState({'showSpinner': false})
      })
    }
    constructor(props) {
        super(props)
        this.state = {
          'showSpinner': false,
          'email': ''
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
                <Text category="s1">E-posta değiştirildiğinde e-posta hesabınızı yeniden onaylamanız gerekmektedir. </Text>
              </View>
            </Layout>
            <Divider style={{marginTop:40}}></Divider>
            <View style={[styles.formContainer]}>
            <TextField
              label={"E-Posta"}
              validate={'email'}
              val={this.state.email}
              value={this.state.email}
              placeholder={this.state.email}
              autoCapitalize={'words'}
              keyboardType={'email-address'}
              onChangeText={value => this.setState({'email': value})}/>
            </View>
            <SpinnerLoader visible={this.state.showSpinner} />
          </ScrollView>
          <View style={styles.footerContainer}>
          <Button
              style={styles.doneButton}
              onPress={onChangeEmailButtonPress}>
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