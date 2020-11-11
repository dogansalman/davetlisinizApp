import React from 'react';
import { StyleSheet, Text, View, Alert } from 'react-native';
import { Button,} from '@ui-kitten/components';
import * as firebase from 'firebase';
import * as ImagePicker from 'expo-image-picker';
import {ProfileAvatar} from '../components/profile-avatar.component'
import {CameraOutlineIcon} from '../components/icons';

export default class ImagePickerButton extends React.Component {

  constructor(props) {
    super(props)
  }

  renderPhotoButton = (): React.ReactElement => (
    <Button
      style={styles.editAvatarButton}
      status='basic'
      accessoryLeft={CameraOutlineIcon}
      onPress={this.onChooseImagePress}
    />
  );

  onChooseImagePress = async () => {
    // From camera
    //let result = await ImagePicker.launchCameraAsync();

    // From libary
    let result = await ImagePicker.launchImageLibraryAsync();

    if (!result.cancelled) {
      this.uploadImage(result.uri, "test-image")
        .then(() => {
          Alert.alert("Success");
        })
        .catch((error) => {
          Alert.alert(error);
        });
    }
  }

  uploadImage = async (uri, imageName) => {
    const response = await fetch(uri);
    const blob = await response.blob();

    var ref = firebase.storage().ref().child("images/" + imageName);
    return ref.put(blob);
  }

  render() {
    return(
      <View style={styles.container}>
          <ProfileAvatar
            style={styles.photo}
            source={require('../assets/images/profile-photo.jpg')}
            editButton={this.renderPhotoButton}
          />
      </View>
    )
  }
}  

/* Styles */
const styles = StyleSheet.create({
  container: { alignItems: "center" },
  avatar: {
    alignSelf: 'center',
  },
  editButton: {
    position: 'absolute',
    alignSelf: 'flex-end',
    bottom: 0,
  },
  photo: {
    aspectRatio: 1.0,
    height: 155,
  },
  editAvatarButton: {
    aspectRatio: 1.0,
    height: 48,
    borderRadius: 24,
  }
})