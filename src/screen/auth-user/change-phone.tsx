import React from 'react';
import { ScrollView, View, StyleSheet, Alert } from 'react-native';
import { Button, Layout,  Divider, Text, Icon } from '@ui-kitten/components';
import * as firebase from 'firebase';
import {KeyboardView} from '../../components/keyboard-view';
import LoaderContext from '../../components/loader-context';
import {TextField} from '../../components/textfield';
import {Validation} from '../../components/validation';
import {showToastr} from '../../services/toastr'
import UserAuth from '../../services/user-auth';

export default class ChangePhone extends React.Component {
    static contextType = LoaderContext

    userAuth = new UserAuth();
    componentDidMount() {
      this.context.setVisible({visible: true})
      firebase.firestore().collection('users').doc(firebase.auth().currentUser.uid).get()
      .then(snapshot => {
        this.setState({'phone': snapshot.get(new firebase.firestore.FieldPath('phone'))});
        this.context.setVisible({visible: false})
      }).catch(err => this.context.setVisible({visible: false}))
    }

    onChangePhoneButtonPress = (): void => {
      Validation([
        {phone: this.state.phone}
      ])
      .then(() => {
        this.context.setVisible({visible: true})
        this.userAuth.changePhone(this.state.phone).then(() => {
          showToastr('Numaranız güncellendi', 'success')
          this.context.setVisible({visible: false})
        }).catch(err =>  {
          this.context.setVisible({visible: false})
            showToastr(err, 'error')
          })
      }).catch(err => {
        showToastr(err, 'error')
        this.context.setVisible({visible: false})
      })
    }

    constructor(props) {
        super(props)
        this.state = {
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
              val={this.state.phone}
              onChangeText={value => this.setState({'phone': value})}
              placeholder={"5xxxxxxxx"}
              autoCapitalize={'words'}
              value={this.state.phone}
              keyboardType={'numeric'}/>     
            </View>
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
        marginTop: 0,
        marginBottom:10,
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
      },
      text: {
        margin: 2,
        color: '#666'
      },
      alternativeContainer: {
        borderRadius: 4,
        marginVertical: 2,
        backgroundColor: 'rgb(252 252 252)',
        paddingTop:30,
        padding:10,
        height:120,
        marginTop:50
      }
    })