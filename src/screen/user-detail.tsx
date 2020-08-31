import React from 'react';
import { ScrollView, View, StyleSheet, Alert } from 'react-native';
import { Button, Layout,  Text, Input, Divider, ButtonGroup } from '@ui-kitten/components';
import { ProfileSetting } from '../components/profile-setting.component';
import { ProfileAvatar } from '../components/profile-avatar.component';
import { CameraIcon } from '../components/icons';
import * as firebase from 'firebase';
import {KeyboardView} from '../components/keyboard-view';
import {SpinnerLoader} from '../components/spinnerloader';
import {TextField} from '../components/textfield';
import {Validation} from '../components/validation';
import {EmailIcon, EditIcon} from '../components/icons';



  /* Logout */
  const onLogoutButtonPress = (): void => {
    firebase.auth().signOut().then(r => {
    }).catch(error => {
      alert("Bir sorun oldu. Oturum kapatılamadı.")
      console.log(error)
    })
  }

  /* Change Phone Button Press */
  const onChangePhoneButtonPress = (props): void => {
    props.navigate('ChangePhone') 
  }
  /* Change Email Button Press*/
  const onChangeEmailButtonPress = (props): void => {
    props.navigate('ChangeEmail')
  }
  const renderPhotoButton = (): React.ReactElement => (
    <Button
      style={styles.photoButton}
      size='small'
      status='basic'
      accessoryLeft={CameraIcon}
    />
  );

  export default class UserDetail extends React.Component  {

  constructor(props) {
    super(props);
    this.state = {
      'user' : '',
      'showSpinner': false
    };
  }

    /* Update Profile */
   onDoneButtonPress = (): void => {

      const firstName = this.state.user.firstname;
      const lastName = this.state.user.lastname;
           
      this.setState({showSpinner: true});
      firebase.firestore().doc(`users/${firebase.auth().currentUser.uid}`)
      .update({
        firstname: firstName,
        lastname: lastName
      }).then(r => {
        console.log(r);
      }).finally(() => {
        this.setState({showSpinner: false})
      }).catch(err => {
        Alert.alert("Bir sorun oldu. Tekrar deneyin.")
        this.setState({showSpinner: false})
      })
    };

  // Get user detail
  componentDidMount() {
    firebase.firestore().collection('users').doc(firebase.auth().currentUser.uid).get()
    .then(snapshot => {
      this.setState({"user": snapshot.data()})
    })
  }

  render() {
    return (
      <KeyboardView style={styles.container}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}>
        <Layout
          style={styles.photoSection}
          level='1'>
          <ProfileAvatar
            style={styles.photo}
            source={this.state.user.photo}
            editButton={renderPhotoButton}
          />
          <View style={styles.nameSection}>
            <ProfileSetting
              style={styles.padding}
              value={this.state.user.firstname}
            />
            <ProfileSetting
              style={styles.padding}
              value={this.state.user.lastname}
            />
          </View>
        </Layout>
        <View style={[styles.container, styles.formContainer]}>

        <TextField
          label={"AD"}
          validate={'required'}
          val={this.state.user.firstname}
          value={this.state.user.firstname}
          placeholder={'Adınız'}
          autoCapitalize={'words'}
          onChangeText={value => this.setState({'firstname': value})}/>

          <TextField
          label={"SOYAD"}
          validate={'required'}
          val={this.state.user.lastname}
          value={this.state.user.lastname}
          placeholder={'Soyadınız'}
          autoCapitalize={'words'}
          onChangeText={value => this.setState({'lastname': value})}/>
          <View  style={styles.containerInputButton}>
            <View style={{'flex': 0.8}}>
                <TextField
                label={'GSM'}
                validate={'gsm'}
                placeholder='0555000000'
                val={this.state.user.phone}
                value={this.state.user.phone}
                keyboardType={'numeric'}
                disabled={true}
                onChangeText={value => this.setState({'gsm': value})}/>
            </View>
            <View  style={{flex:0.2}}>
              <Button size="medium" appearance='ghost' status='basic' style={{marginTop:20, height:43}}  accessoryLeft={EditIcon}  onPress={() => onChangePhoneButtonPress(this.props.navigation)}></Button>
            </View>
          </View>
          <View  style={styles.containerInputButton}>
            <View style={{'flex': 0.8}}>
                <TextField
                label={'E-Posta'}
                validate={'email'}
                placeholder='0555000000'
                val={this.state.user.email}
                value={this.state.user.email}
                keyboardType={'email-address'}
                disabled={true}
                onChangeText={value => this.setState({'email': value})}/>
            </View>
            <View  style={{flex:0.2}}>
              <Button size="medium" appearance='ghost' status='basic' style={{marginTop:20, height:43}}  accessoryLeft={EditIcon} onPress={() => onChangeEmailButtonPress(this.props.navigation)}></Button>
            </View>
          </View>
          <Divider></Divider>
        </View>
        <SpinnerLoader visible={this.state.showSpinner} />
      </ScrollView>

      <View style={styles.padding}>
        <Button
          style={styles.doneButton}
          onPress={this.onDoneButtonPress}>
          TAMAM
        </Button>
        <Button
          style={styles.doneButton}
          onPress={onLogoutButtonPress}>
          OTURUMU KAPAT
        </Button>
        </View>
      </KeyboardView>
    );
  }
};


/* Styles */
const styles = StyleSheet.create({
  containerInputButton: {
    flexDirection: 'row',
  },
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  contentContainer: {
    paddingBottom: 24,
  },
  photoSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  photo: {
    aspectRatio: 1.0,
    height: 76,
  },
  formContainer: {
    marginTop: 48,
    paddingHorizontal: 16,
  },
  photoButton: {
    aspectRatio: 1.0,
    height: 32,
    borderRadius: 16,
  },
  nameSection: {
    flex: 1,
    marginHorizontal: 8,
  },
  doneButton: {
    marginTop: 24,
  },
  padding: {
    padding: 16,
  },
})

