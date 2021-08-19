import React, {useContext, useState} from "react";""
import { View, StyleSheet, SafeAreaView} from "react-native";
import * as firebase from 'firebase'
import {showToastr} from '../../services/toastr'
import {UserProfileContext } from '../../components/profile-context';
import { Menu, MenuItem} from '@ui-kitten/components';
import {ScreenHeader} from '../../components/screen-header'
import { Policy } from "../policy";
export const Settings = (props) => {

  const [showPolicy, setShowPolicy] = useState(false)
  const {profile} = useContext(UserProfileContext);
  
 
  /* Logout b*/
  const onLogoutButtonPress = (): void => {
    
    firebase.default.auth().signOut().then(r => {
    }).catch(error => {
      showToastr('Bir sorun oluştu! ', 'error')
    })
  }

  return (
  <SafeAreaView style={{ flex: 1, backgroundColor:'#fff' }}>
      <ScreenHeader title={'Hesabım'} backPress={props.navigation.goBack}></ScreenHeader>
      <View style={styles.settingContainer}>
        <Menu style={styles.container}>
          <MenuItem title='Şifre Değiştir' onPress={() => props.navigation.navigate('ChangePass')} />
          <MenuItem title='GSM No Değiştir' onPress={() => props.navigation.navigate('ChangePhone')}/>
          <MenuItem title='Gizlilik ve Kullanım Koşulları' onPress={() => setShowPolicy(true)}/>
          { profile.public_to_invitation &&   <MenuItem title='Davete Açık Bölgeler' onPress={() => props.navigation.navigate('PublicInvitationPlace')}/>  }
          <MenuItem title='Oturumu Kapat' onPress={onLogoutButtonPress}/>
        </Menu>
      </View>
    
      <Policy showPolicy={showPolicy} setShowPolicy={setShowPolicy}></Policy>
      
    </SafeAreaView>
  );
}
/* Styles */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  settingContainer: {
    flex:1,
  },
});

export default Settings;