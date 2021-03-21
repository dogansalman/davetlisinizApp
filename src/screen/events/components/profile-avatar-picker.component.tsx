import React, {useState, useEffect} from 'react';
import { StyleSheet, View} from 'react-native';
import { Button} from '@ui-kitten/components';
import * as ImagePicker from 'expo-image-picker';
import {ProfileAvatar} from '../../../components/profile-avatar.component'
import {CameraOutlineIcon} from '../../../components/icons';
import ImageManipulation from '../../../components/image-manipulation';

export const ProfileAvatarPhotoPicker = (props) => {
  const [eventPerson, setEventPerson] = useState(props.eventPerson)
  const [isVisibleEditor, setVisibleEditor] = useState(false);
  const [uri, setUri] = useState('');
  

  const renderPhotoButton = (): React.ReactElement => (
    <Button
      style={styles.editAvatarButton}
      status='basic'
      accessoryLeft={CameraOutlineIcon}
      onPress={onChooseImagePress}
    />
  );

  const onChooseImagePress = async () => {
    // From libary
    let result = await ImagePicker.launchImageLibraryAsync();
    if (!result.cancelled) {
      setUri(result.uri);
      setVisibleEditor(true)      
    }
  }

  /* Return Profile Image Src */
  const profileImage = () => {
    if(eventPerson.photo) {
      return {uri: eventPerson.photo}
    }
    return require('../../../assets/images/profile-photo.jpg');
  }


  useEffect(() => {
    
    if(uri) {
      props.setPhoto(uri);
      setEventPerson({...eventPerson, photo: uri})
    }
    
    
    return () => {}
  }, [uri])

  return( 
    <View style={styles.container}>
      {isVisibleEditor && <ImageManipulation uri={uri} setUri={setUri} isVisible={isVisibleEditor}
    onSelection={(e) => { setVisibleEditor(false);}}
     onToggle={() => setVisibleEditor(!isVisibleEditor)}></ImageManipulation>}

        <ProfileAvatar
          style={styles.photo}
          source={profileImage()}
          editButton={renderPhotoButton}
        />
    </View>
  )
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

export default ProfileAvatarPhotoPicker;