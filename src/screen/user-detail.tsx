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
import {EditIcon} from '../components/icons';
import {Validation} from '../components/validation';
import ModelUser from '../model/model-user';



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

  const renderPhotoButton = (): React.ReactElement => (
    <Button
      style={styles.photoButton}
      size='small'
      status='basic'
      accessoryLeft={CameraIcon}
    />
  );

  // Model User
  const modelUser = new ModelUser();


  export default class UserDetail extends React.Component  {
      constructor(props) {
        super(props);
        this.state = {
          'firstname' : '',
          'lastname' : '',
          'phone': '',
          'email': '',
          'photo': '',
          'showSpinner': false
        };

      }


      /* Update Profile */
    onDoneButtonPress = (): void => {    
      modelUser.validateEmail(this.state.email)
      // .then(() => modelUser.updateProfile(this.state.firstname, this.state.lastname, this.state.email))
      // .then(() =>  this.setState({showSpinner: false}))
      .catch((err) => {
          Alert.alert(err)
          this.setState({showSpinner: false})
      })
      
      this.setState({showSpinner: true})
      // firebase.firestore().doc(`users/${firebase.auth().currentUser.uid}`)
      // .update({
      //   firstname:  this.state.firstname,
      //   lastname:  this.state.lastname,
      //   email: this.state.email
      // }).then(r => {
      //   console.log(r);
      // }).finally(() => {
      //   this.setState({showSpinner: false})
      // }).catch(err => {
      //   Alert.alert("Bir sorun oldu. Tekrar deneyin.")
      //   this.setState({showSpinner: false})
      // })
    };

    // Get user detail
    componentDidMount() {
      console.ignoredYellowBox = ['Setting a timer'];

      this.setState({'showSpinner': true})
      this._isMounted = true;
      if(this._isMounted)
        firebase.firestore().collection('users').doc(firebase.auth().currentUser.uid).get()
        .then(snapshot => {
          this.setState({"firstname": snapshot.data().firstname})
          this.setState({"lastname": snapshot.data().lastname})
          this.setState({"phone": snapshot.data().phone})
          this.setState({"email": snapshot.data().email})
          this.setState({"photo": snapshot.data().photo});
          this.setState({'showSpinner': false})
        })
    }
    componentWillUnmount() {
      this._isMounted = false;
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
              source={{uri: this.state.photo}}
              editButton={renderPhotoButton}
            />
            <View style={styles.nameSection}>
              <ProfileSetting
                style={styles.padding}
                value={this.state.firstname}
              />
              <ProfileSetting
                style={styles.padding}
                value={this.state.lastname}
              />
            </View>
          </Layout>
          <View style={[styles.container, styles.formContainer]}>

          <TextField
            label={"AD"}
            validate={'required'}
            val={this.state.firstname}
            onChangeText={value => this.setState({'firstname': value})}
            value={this.state.firstname}
            placeholder={this.state.firstname}
            autoCapitalize={'words'}
            />

            <TextField
            label={"SOYAD"}
            validate={'required'}
            val={this.state.lastname}
            onChangeText={value => this.setState({'lastname': value})}
            value={this.state.lastname}
            placeholder={this.state.lastname}
            autoCapitalize={'words'}/>

            <TextField
              label={'E-Posta'}
              validate={'email'}
              placeholder='0555000000'
              val={this.state.email}
              value={this.state.email}
              keyboardType={'email-address'}
              onChangeText={value => this.setState({'email': value})}/>

            <View  style={styles.containerInputButton}>
              <View style={{'flex': 0.8}}>
                  <TextField
                  label={'GSM'}
                  validate={'gsm'}
                  placeholder='0555000000'
                  val={this.state.phone}
                  value={this.state.phone}
                  keyboardType={'numeric'}
                  disabled={true}
                  onChangeText={value => this.setState({'gsm': value})}/>
              </View>
              <View  style={{flex:0.2}}>
                <Button size="medium" appearance='ghost' status='basic' style={{marginTop:20, height:43}}  accessoryLeft={EditIcon}  onPress={() => onChangePhoneButtonPress(this.props.navigation)}></Button>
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

