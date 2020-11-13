import React from 'react';
import { StyleSheet, Text, View, Alert } from 'react-native';
import { Button, Icon,} from '@ui-kitten/components';
import * as firebase from 'firebase';
import * as ImagePicker from 'expo-image-picker';
import {ProfileAvatar} from '../components/profile-avatar.component'
import {CameraOutlineIcon} from '../components/icons';



/*
TODO

Libary'den sectigimiz image'i src olarak veremiyoruz. AMEKA 
require() static kaynaga erisebiliyor state veya props ile dinamik durumda sorun yaratiyor.
docs
https://reactnative.dev/docs/images



*/
let icon;

export default class ImagePickerButton extends React.Component {


  constructor(props) {
    super(props)
   
    this.state = {
      eventPerson: props.eventPerson
    }
   

    icon = props.eventPerson.photo == null ? '../assets/images/profile-photo.jpg' : props.eventPerson.photo;
    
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
      //this.props.changePhoto('../assets/images/profile-photo.jpg')
      this.setState({eventPerson: {...this.state.eventPerson, photo: result.uri }})
      console.log(this.state.eventPerson, "UPDAEDED PERSON DETAIL")
      // this.uploadImage(result.uri, "test-image")
      //   .then(() => {
      //     Alert.alert("Success");
      //   })
      //   .catch((error) => {
      //     Alert.alert(error);
      //   });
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
            source={{uri: '../assets/images/profile-photo.jpg'}}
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