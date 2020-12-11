import React, {useEffect, useContext, useState} from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { ScrollView, View, StyleSheet, TouchableOpacity } from 'react-native';
import { Button, Layout, Divider, Text } from '@ui-kitten/components';
import { ProfileAvatar } from '../../components/profile-avatar.component';
import { CameraIcon, TrashIcon } from '../../components/icons';
import { KeyboardView } from '../../components/keyboard-view';
import LoaderContext from '../../components/loader-context';
import * as firebase from 'firebase';
import UserContext  from '../../components/user-context';
import { TextField } from '../../components/textfield';
import { Validation } from '../../components/validation';
import { showToastr } from '../../services/toastr';
import { validateEmail, updateProfile} from '../../services/user-auth';
import * as ImagePicker from 'expo-image-picker';
import {uploadImage} from '../../services/storage';
import { AuthContext } from "../../components/test-context";


export const UserDetail = (props): React.ReactElement => {

  const contextLoader= useContext(LoaderContext)
  const contextUser = useContext(UserContext)
  const [user, setUser] = useState(null);
  const { authState, authActions } = React.useContext(AuthContext);

  const renderPhotoButton = (): React.ReactElement => (
    <Button
      style={styles.photoButton}
      size='medium'
      status='basic'
      onPress={onChooseImagePress}
      accessoryLeft={CameraIcon}
    />
  );

  const onChooseImagePress = async () => {    
      // From libary
      let result = await ImagePicker.launchImageLibraryAsync();
      if (!result.cancelled) {
        contextLoader.setVisible({visible: true})
        setUser({ ...user, photo: result.uri})
        let ref_ = firebase.firestore().collection('users').doc(firebase.auth().currentUser.uid);

        uploadImage(result.uri, `users/${firebase.auth().currentUser.uid}/profile`)
          .then(r => {
            r.ref.getDownloadURL()
            .then(url_ => {
              ref_.update({  'photo': url_ }).then(() => { 
                contextLoader.setVisible({visible: false})
                showToastr('Bilgileriniz güncellendi.', 'success');
                contextUser.setUser({user: user})
              });

            }).catch(() => contextLoader.setVisible({visible: false}))
          })
      }
  }
    /* Return Profile Image Src */
  const profileImage = () => {
    if(user && user.photo) {
      return {uri: user.photo}
    }
    return require('../../assets/images/profile-photo.jpg');
  }

   /* Update Profile */
  const onDoneButtonPress = (): void => {


    authActions.authStateChanged({ name: "Burhanuddin" });
    console.log("updatedd")
    return;

    contextLoader.setVisible({ visible: true })
    Validation([
      { required: user.firstname },
      { required: user.lastname },
      { email: user.email }
    ])
      .then(() => validateEmail(user.email))
      .then(() => updateProfile(user.firstname, user.lastname, user.email))
      .then(() => {
        
        
        contextLoader.setVisible({ visible: false })
        showToastr('Bilgileriniz güncellendi.', 'success');
      })
      .catch(err => {
        contextLoader.setVisible({ visible: false })
        contextUser.setUser(user);
        showToastr(err, 'error')
      })
  };

  useEffect(() => {
    // Get and set global user provided value
    const _user =  contextUser.user;
    setUser(_user)
    return () => {}
  }, [])

  useFocusEffect(
    // Set context user data on focus screen
    React.useCallback(() => {
      setUser(contextUser.user)
      console.log(authState)
      return () => {}
    }, [])
  );

  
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
            source={profileImage()}
            editButton={renderPhotoButton}
          />
        </Layout>
        <Layout style={{ alignItems:'center', paddingTop:5}}>
        <Button accessoryLeft={TrashIcon} appearance='ghost' onPress={() => alert("delete photo")} size='small' status='basic'>
          Fotoğrafı Kaldır
        </Button>
        </Layout>
        <View style={[styles.container, styles.formContainer]}>

          <TextField
            label={"AD"}
            validate={'required'}
            val={user?.firstname}
            onChangeText={value => setUser({ ...user, firstname: value})}
            value={user?.firstname}
            placeholder={user?.firstname}
            autoCapitalize={'words'}
          />

          <TextField
            label={"SOYAD"}
            validate={'required'}
            val={user?.lastname}
            onChangeText={value => setUser({...user, lastname: value})}
            value={user?.lastname}
            placeholder={user?.lastname}
            autoCapitalize={'words'} />

          <TextField
            label={'E-Posta'}
            validate={'email'}
            placeholder='E-posta'
            val={user?.email}
            onChangeText={value => setUser({...user, email: value})}
            value={user?.email}
            keyboardType={'email-address'}/>
             
          <Divider></Divider>
        </View>

      </ScrollView>

      <View style={styles.padding}>
        <Button
          style={styles.doneButton}
          onPress={onDoneButtonPress}>
          TAMAM
          </Button>
      </View>
    </KeyboardView>
  );
}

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
    marginTop:0,
    paddingTop:20,
    justifyContent: 'center',
    alignContent: 'center'
  },
  photo: {
    aspectRatio: 1.0,
    height: 140,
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
    marginTop: 10,
    padding: 5
  },
  tinyButton: {
    color: '#d5d5d5',
    fontSize: 14,
    marginVertical: 0
  }
})

