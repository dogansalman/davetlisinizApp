import React, {useContext, useState} from "react";""
import { View, StyleSheet, Modal, SafeAreaView} from "react-native";
import { Button } from "@ui-kitten/components";
import * as firebase from 'firebase'
import {showToastr} from '../../services/toastr'
import {UserProfileContext } from '../../components/profile-context';
//import { WebView } from 'react-native-webview';
import { CloseXIcon } from '../../components/icons';
import { Menu, MenuItem} from '@ui-kitten/components';
import {ScreenHeader} from '../../components/screen-header'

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
    
      <Modal animationType="slide" transparent={true} visible={showPolicy} onRequestClose={() => {setShowPolicy(false)}}>
        <SafeAreaView style={{ flex: 1, backgroundColor: "transparent" }}>
          <View style={{backgroundColor:'#fff', flexDirection:'row', justifyContent:'flex-end' }}>
                <Button appearance='ghost' status='basic' size='medium' accessoryLeft={CloseXIcon} onPress={() => setShowPolicy(false)}></Button>
          </View>

          <View style={{flex:1, backgroundColor:'#fff'}}>
            {/* <WebView source={{ uri: 'https://davetlimsiniz.com/policy' }} style={{ marginTop: 0 }} />           */}
          </View>
        </SafeAreaView>
      </Modal>  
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