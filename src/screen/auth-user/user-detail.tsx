import React, {useEffect, useContext, useState} from 'react';
import { ScrollView, View, StyleSheet } from 'react-native';
import { Button, Layout, Divider } from '@ui-kitten/components';
import { ProfileAvatar } from '../../components/profile-avatar.component';
import { CameraIcon, TrashIcon } from '../../components/icons';
import { KeyboardView } from '../../components/keyboard-view';
import {LoaderContext} from '../../components/loader-context';
import * as firebase from 'firebase';
import { TextField } from '../../components/textfield';
import { Validation } from '../../components/validation';
import { showToastr } from '../../services/toastr';
import { validateEmail, updateProfile, removeProfilePhoto} from '../../services/user-auth';
import * as ImagePicker from 'expo-image-picker';
import {uploadImage} from '../../services/storage';
import  {UserProfileContext}  from '../../components/profile-context'
import ImageManipulation from '../../components/image-manipulation';


export const UserDetail = (props) => {

  const {setVisible} = useContext(LoaderContext)
  const { profile, setProfile } = useContext(UserProfileContext);
  const [user, setUser] = useState(null);

  const [isVisibleEditor, setVisibleEditor] = useState(false);
  const [uri, setUri] = useState('');

  const renderPhotoButton = (): React.ReactElement => (
    <Button
      style={styles.photoButton}
      size='medium'
      status='basic'
      onPress={onChooseImagePress}
      accessoryLeft={CameraIcon}
    />
  );


  /* Upload image to cloud */
  const imageToCloud = (src) => {
    let ref_ = firebase.firestore().collection('users').doc(firebase.auth().currentUser.uid);
    uploadImage(src, `users/${firebase.auth().currentUser.uid}/profile`)
      .then(r => {
        r.ref.getDownloadURL()
        .then(url_ => {
          ref_.update({  'photo': url_ }).then(() => { 
            setVisible(false)
            
            let u = user;
            u.photo = url_;
            setUser(u);
            setProfile(user);
            showToastr('Bilgileriniz güncellendi.', 'success');
          });

        }).catch(() => setVisible(false))
      })
  }

  const onChooseImagePress = async () => {    
      // From libary
      let result = await ImagePicker.launchImageLibraryAsync();
      if (!result.cancelled) {
        setUri(result.uri)
        setVisible(true)
        setVisibleEditor(true)

        // uploadImage(result.uri, `users/${firebase.auth().currentUser.uid}/profile`)
        //   .then(r => {
        //     r.ref.getDownloadURL()
        //     .then(url_ => {
        //       ref_.update({  'photo': url_ }).then(() => { 
        //         setVisible(false)
               
        //         let u = user;
        //         u.photo = url_;
        //         setUser(u);
        //         setProfile(user);
        //         showToastr('Bilgileriniz güncellendi.', 'success');
        //       });

        //     }).catch(() => setVisible(false))
        //   })
      }
  }

  const removePhoto = () => {
    setVisible(true);
    removeProfilePhoto().then(() => {
      setUri('')
      setUser({ ...user, photo: null})
      setVisible(false);
    }).catch((err) => {
      showToastr(err, 'error')
      setVisible(true)
    })
  }

  const RemoveProfilePhotoButton = (): React.ReactElement => {
    if(user && user.photo) 
    {
      return (
        <Button accessoryLeft={TrashIcon} appearance='ghost' onPress={removePhoto} size='small' status='basic'>
        Fotoğrafı Kaldır
        </Button>
      )
    } 
    return ( null )
  }


  /* Return profile image src */
  const profileImage = () => {
    if(uri) return {uri: uri};

    if(user && user.photo) {
      return {uri: user.photo}
    }
    return require('../../assets/images/profile-photo.jpg');
  }

   /* Update Profile */
  const onDoneButtonPress = (): void => {

    setVisible(true)
    Validation([
      { required: user.firstname },
      { required: user.lastname },
      { email: user.email }
    ])
      .then(() => validateEmail(user.email))
      .then(() => updateProfile(user.firstname, user.lastname, user.email))
      .then(() => {
        setVisible(false)
        showToastr('Bilgileriniz güncellendi.', 'success');
      })
      .catch(err => {
        setVisible(false)
        setProfile(user)
        showToastr(err, 'error')
      })
  };

  /* Url changed when updated to user profile */
  useEffect(() => {
    if(uri) {
      let u = user;
      u.photo = {uri: uri};
      setUser(u);
    }
    return () => {}
  }, [uri])


  /* Get and set global user provided value */
  useEffect(() => {
    if(!user) {
      const _user =  profile
      setUser(_user)
    }
    return () => {}
  }, [])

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

        <RemoveProfilePhotoButton></RemoveProfilePhotoButton>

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
    
      {isVisibleEditor && <ImageManipulation uri={uri} setUri={setUri} isVisible={isVisibleEditor}
       onSelection={(e) => { 
          setVisibleEditor(false);
          setVisible(false);
          showToastr('Bilgileriniz güncellendi.', 'success');
          
          // upload to cloud 
          imageToCloud(e)

        }}
        onToggle={() => setVisibleEditor(!isVisibleEditor)}></ImageManipulation>}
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

