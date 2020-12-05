import React from 'react';
import { ScrollView, View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { Button, Layout, Divider } from '@ui-kitten/components';
import { InfoLabel } from '../../components/info-label.component';
import { ProfileAvatar } from '../../components/profile-avatar.component';
import { CameraIcon } from '../../components/icons';
import * as firebase from 'firebase';
import { KeyboardView } from '../../components/keyboard-view';
import LoaderContext from '../../components/loader-context';
import { TextField } from '../../components/textfield';
import { Validation } from '../../components/validation';
import { showToastr } from '../../services/toastr';
import UserAuth from '../../services/user-auth';
import * as ImagePicker from 'expo-image-picker';
 



// User model
const userAuth = new UserAuth();
let _isMounted = true;

export default class UserDetail extends React.Component {

  renderPhotoButton = (): React.ReactElement => (
    <Button
      style={styles.photoButton}
      size='small'
      status='basic'
      onPress={this.onChooseImagePress}
      accessoryLeft={CameraIcon}
    />
  );

  onChooseImagePress = async () => {
    //let result = await ImagePicker.launchCameraAsync();
  
    // From libary
    let result = await ImagePicker.launchImageLibraryAsync();
    if (!result.cancelled) {
      this.setState({'photo': result.uri })
      //this.props.setPhoto(result.uri);
      //this.setState({eventPerson: {...this.state.eventPerson, photo: result.uri }})
    }
  }
  
  /* Return Profile Image Src */
  profileImage = () => {
    if(this.state.photo) {
      return {uri: this.state.photo}
    }
    return require('../../assets/images/profile-photo.jpg');
  }

  static contextType = LoaderContext
  constructor(props, context) {
    super(props);
    context.setVisible({ visible: true })
    this.state = {
      'firstname': '',
      'lastname': '',
      'phone': '',
      'email': '',
      'photo': ''
    };
  }

  /* Update Profile */
  onDoneButtonPress = (): void => {

    this.context.setVisible({ visible: true })
    Validation([
      { required: this.state.firstname },
      { required: this.state.lastname },
      { email: this.state.email }
    ])
      .then(() => userAuth.validateEmail(this.state.email))
      .then(() => userAuth.updateProfile(this.state.firstname, this.state.lastname, this.state.email))
      .then(() => {
        this.context.setVisible({ visible: false })
        showToastr('Bilgileriniz güncellendi.', 'success');
      })
      .catch(err => {
        this.context.setVisible({ visible: false })
        showToastr(err, 'error')
      })

  };

  // Get user detail
  componentDidMount() {
    if (_isMounted) {
      firebase.firestore().collection('users').doc(firebase.auth().currentUser.uid).get()
        .then(snapshot => {
          this.setState({ "firstname": snapshot.data().firstname })
          this.setState({ "lastname": snapshot.data().lastname })
          this.setState({ "phone": snapshot.data().phone })
          this.setState({ "email": snapshot.data().email })
          this.setState({ "photo": snapshot.data().photo });
          this.context.setVisible({ visible: false })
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
              source={this.profileImage()}
              editButton={this.renderPhotoButton}
            />
            <View style={styles.nameSection}>
              <InfoLabel
                style={styles.padding}
                value={this.state.firstname}
              />
              <InfoLabel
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
              onChangeText={value => this.setState({ 'firstname': value })}
              value={this.state.firstname}
              placeholder={this.state.firstname}
              autoCapitalize={'words'}
            />

            <TextField
              label={"SOYAD"}
              validate={'required'}
              val={this.state.lastname}
              onChangeText={value => this.setState({ 'lastname': value })}
              value={this.state.lastname}
              placeholder={this.state.lastname}
              autoCapitalize={'words'} />

            <TextField
              label={'E-Posta'}
              validate={'email'}
              placeholder='E-posta'
              val={this.state.email}
              value={this.state.email}
              keyboardType={'email-address'}
              onChangeText={value => this.setState({ 'email': value })} />
            <Divider></Divider>
          </View>

        </ScrollView>

        <View style={styles.padding}>
          <Button
            style={styles.doneButton}
            onPress={this.onDoneButtonPress}>
            TAMAM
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
    marginTop: 10,
    padding: 5
  },
  tinyButton: {
    color: '#d5d5d5',
    fontSize: 14,
    marginVertical: 0
  }
})

