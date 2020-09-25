import React from 'react';
import { ScrollView, View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { Button, Layout, Divider } from '@ui-kitten/components';
import { ProfileSetting } from '../../components/profile-setting.component';
import { ProfileAvatar } from '../../components/profile-avatar.component';
import { CameraIcon } from '../../components/icons';
import * as firebase from 'firebase';
import {KeyboardView} from '../../components/keyboard-view';
import LoaderContext from '../../components/loader-context';
import {TextField} from '../../components/textfield';
import {EditIcon} from '../../components/icons';
import {Validation} from '../../components/validation';
import UserAuth from '../../services/user-auth';
import {showToastr} from '../../services/toastr';

  /* Logout */
  const onLogoutButtonPress = (): void => {
    firebase.auth().signOut().then(r => {
    }).catch(error => {
      showToastr('Oturumunuz kapatılamadı! ', 'error')
    })
  }

  const onChangePassButtonPress = (props): void => { 
    props.navigate('ChangePass') 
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
  // User model
  const userAuth = new UserAuth();
  let _isMounted = true;
  

  export default class UserDetail extends React.Component  {
    
      static contextType = LoaderContext
      constructor(props) {
        super(props);
        this.state = {
          'firstname' : '',
          'lastname' : '',
          'phone': '',
          'email': '',
          'photo': ''
        };

      
      }

      /* Update Profile */
    onDoneButtonPress = (): void => {    

      this.context.setVisible({visible: true})
      Validation([
        {required: this.state.firstname},
        {required: this.state.lastname},
        {email: this.state.email}
      ])
      .then(() =>  userAuth.validateEmail(this.state.email))
      .then(() =>  userAuth.updateProfile(this.state.firstname, this.state.lastname, this.state.email))
      .then(() => {
        this.context.setVisible({visible: false})
        showToastr('Bilgileriniz güncellendi.', 'success');
      })
      .catch(err => {
        this.context.setVisible({visible: false})
        showToastr(err, 'error')
      })

    };

    // Get user detail
    componentDidMount() {  
      console.ignoredYellowBox = ['Setting a timer'];
      if(_isMounted)
      {
        this.context.setVisible({visible: true})
        firebase.firestore().collection('users').doc(firebase.auth().currentUser.uid).get()
        .then(snapshot => {
          console.log("user detail")
          this.setState({"firstname": snapshot.data().firstname})
          this.setState({"lastname": snapshot.data().lastname})
          this.setState({"phone": snapshot.data().phone})
          this.setState({"email": snapshot.data().email})
          this.setState({"photo": snapshot.data().photo});
          this.context.setVisible({visible: false})
        })
        
      }
    }
    componentWillUnmount() {
      _isMounted = false;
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
              placeholder='E-posta'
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

            <Button  appearance='ghost' status='basic' onPress={() => onChangePassButtonPress(this.props.navigation)}>
              ŞİFRE DEĞİŞTİR
            </Button>

            <Divider></Divider>
          </View>
        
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
  tinyButtonContainer: {
    alignItems: 'center',
    marginTop:10,
    padding:5
  },
  tinyButton: {
    color:'#d5d5d5',
    fontSize: 14,
    marginVertical: 0
  }
})

