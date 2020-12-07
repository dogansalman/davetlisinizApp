import React, {useEffect, useContext, useState} from 'react';
import { ScrollView, View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { Button, Layout, Divider } from '@ui-kitten/components';
import { InfoLabel } from '../../components/info-label.component';
import { ProfileAvatar } from '../../components/profile-avatar.component';
import { CameraIcon } from '../../components/icons';
import { KeyboardView } from '../../components/keyboard-view';
import LoaderContext from '../../components/loader-context';
import UserContext  from '../../components/user-context';
import { TextField } from '../../components/textfield';
import { Validation } from '../../components/validation';
import { showToastr } from '../../services/toastr';
import { validateEmail, updateProfile} from '../../services/user-auth';
import * as ImagePicker from 'expo-image-picker';
  

export const UserDetail = (props): React.ReactElement => {

  const contextLoader= useContext(LoaderContext)
  const contextUser = useContext(UserContext)
  const [user, setUser] = useState(UserContext.user);

  const renderPhotoButton = (): React.ReactElement => (
    <Button
      style={styles.photoButton}
      size='small'
      status='basic'
      onPress={onChooseImagePress}
      accessoryLeft={CameraIcon}
    />
  );

  const onChooseImagePress = async () => {
      //let result = await ImagePicker.launchCameraAsync();
    
      // From libary
      let result = await ImagePicker.launchImageLibraryAsync();
      if (!result.cancelled) {

        //this.setState({'photo': result.uri })
        //this.props.setPhoto(result.uri);
        //this.setState({eventPerson: {...this.state.eventPerson, photo: result.uri }})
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

    // this.context.setVisible({ visible: true })
    // Validation([
    //   { required: this.state.firstname },
    //   { required: this.state.lastname },
    //   { email: this.state.email }
    // ])
    //   .then(() => validateEmail(this.state.email))
    //   .then(() => updateProfile(this.state.firstname, this.state.lastname, this.state.email))
    //   .then(() => {
    //     this.context.setVisible({ visible: false })
    //     showToastr('Bilgileriniz güncellendi.', 'success');
    //   })
    //   .catch(err => {
    //     this.context.setVisible({ visible: false })
    //     showToastr(err, 'error')
    //   })

  };


  useEffect(() => {
    // Get and set global user provided value
    console.log(contextUser.user, "USER DATA")
    setUser(contextUser.user)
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
          <View style={styles.nameSection}>
            <InfoLabel
              style={styles.padding}
              value={user.firstname}
            />
            <InfoLabel
              style={styles.padding}
              value={user.lastname}
            />
          </View>
        </Layout>
        <View style={[styles.container, styles.formContainer]}>

          <TextField
            label={"AD"}
            validate={'required'}
            val={user.firstname}
            onChangeText={value => setUser({ ...user, firstname: value})}
            value={user.firstname}
            placeholder={user.firstname}
            autoCapitalize={'words'}
          />

          <TextField
            label={"SOYAD"}
            validate={'required'}
            val={user.lastname}
            onChangeText={value => setUser({...user, lastname: value})}
            value={user.lastname}
            placeholder={user.lastname}
            autoCapitalize={'words'} />

          <TextField
            label={'E-Posta'}
            validate={'email'}
            placeholder='E-posta'
            val={user.email}
            onChangeText={value => setUser({...user, email: value})}
            value={user.email}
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
    marginTop: 10,
    padding: 5
  },
  tinyButton: {
    color: '#d5d5d5',
    fontSize: 14,
    marginVertical: 0
  }
})

