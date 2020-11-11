import React from 'react';
import { Image, StyleSheet, Button, Text, View, Alert, TouchableOpacity, TouchableOpacityProps } from 'react-native';
import * as firebase from 'firebase';
import * as ImagePicker from 'expo-image-picker';
import { Avatar } from '@ui-kitten/components';


export default class ImagePickerButton extends React.Component {

  constructor(props) {
    super(props)
  }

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
        <TouchableOpacity style={styles.tinyButtonContainer} activeOpacity={.8} onPress={this.onChooseImagePress}>
          <Avatar source={require('../../assets/icon.png')} />
        </TouchableOpacity>
      </View>
    )
  }
}  

/* Styles */
const styles = StyleSheet.create({
  container: { alignItems: "center" },
  tinyButtonContainer: {
    alignItems: 'center',
    marginTop: 10,
    padding: 5
  }
})