import React from 'react';
import { ScrollView, View, StyleSheet, BackHandler } from 'react-native';
import { Button, Layout, StyleService, Text, useStyleSheet, Input, Divider } from '@ui-kitten/components';
import { ProfileSetting } from '../components/profile-setting.component';
import { ProfileAvatar } from '../components/profile-avatar.component';
import { CameraIcon } from '../components/icons';
import { Profile } from '../model/user-detail';
import * as firebase from 'firebase';
import {KeyboardView} from '../components/keyboard-view';
const profile: Profile = Profile.jenniferGreen();

 
  /* Update Profile */
  const onDoneButtonPress = (navigation): void => {
    navigation && navigation.goBack();
  };

  /* Logout */
  const onLogoutButtonPress = (): void => {
    firebase.auth().signOut().then(r => {
    }).catch(error => {
      alert("Bir sorun oldu. Oturum kapatılamadı.")
      console.log(error)
    })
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
      firstName : null,
      lastName: null
    };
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
            source={profile.photo}
            editButton={renderPhotoButton}
          />
          <View style={styles.nameSection}>
            <ProfileSetting
              style={styles.setting}
              value={profile.firstName}
            />
            <ProfileSetting
              style={styles.setting}
              value={profile.lastName}
            />
          </View>
        </Layout>
        <Text
          style={styles.description}
          appearance='hint'>
          {profile.description}
        </Text>
        <View style={[styles.container, styles.formContainer]}>
  
        <Input
            placeholder={profile.firstName}
            label='AD'
            autoCapitalize='words'
            value={profile.firstName}
            onChangeText={(value) => this.setState({'firstname': value})}
          />
  
          <Input
            placeholder={profile.lastName}
            label='Soyad'
            autoCapitalize='words'
            value={profile.lastName}
            onChangeText={(value) => this.setState({'firstname': value})}
          />
  
            <Input
            placeholder={profile.email}
            label='E-Posta'
            autoCapitalize='words'
            value={profile.email}
            onChangeText={(value) => this.setState({'firstname': value})}
          />
        <Divider></Divider>
      <Button
          style={styles.doneButton}
          onPress={onDoneButtonPress}>
          TAMAM
        </Button>
        <Button
          style={styles.doneButton}
          onPress={onLogoutButtonPress}>
          OTURUMU KAPAT
        </Button>
        </View>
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
  description: {
    padding: 24,
    backgroundColor: '#ffffff',
  },
  doneButton: {
    marginHorizontal: 24,
    marginTop: 24,
  },
  setting: {
    padding: 16,
  },
  emailSetting: {
    marginTop: 24,
  }
})

