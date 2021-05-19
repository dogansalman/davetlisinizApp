import React, {useContext, useState} from "react";""
import { View, StyleSheet, Modal } from "react-native";
import { Button } from "@ui-kitten/components";
import { Setting } from "../../components/settings-section.component";
import * as firebase from 'firebase'
import {showToastr} from '../../services/toastr'
import {UserProfileContext } from '../../components/profile-context';
import { WebView } from 'react-native-webview';
import { CloseXIcon } from '../../components/icons';


export const Settings = (props) => {

  const [showPolicy, setShowPolicy] = useState(false)
  const {profile} = useContext(UserProfileContext);
  
  /* Logout */
  const onLogoutButtonPress = (): void => {
    firebase.default.auth().signOut().then(r => {
    }).catch(error => {
      showToastr('Bir sorun oluştu! ', 'error')
    })
  }

  return (
    <View style={styles.container}>
        <Setting style={styles.setting} hint="Şifre Değiştir" onPress={() => props.navigation.navigate('ChangePass')} />
        <Setting style={[styles.setting]} hint="Gsm Numarasını Değiştir" onPress={() => props.navigation.navigate('ChangePhone')}/>
        <Setting style={styles.setting} onPress={() => setShowPolicy(true)} hint="Gizlilik ve Kullanım Koşulları" />
        {profile.public_to_invitation && <Setting style={styles.setting}  hint="Özel Davetli Bölge İzinleri" onPress={() => props.navigation.navigate('PublicInvitationPlace')}></Setting>}
        <Setting style={styles.setting} hint="Oturumu Kapat" onPress={onLogoutButtonPress} />
      
        <Modal animationType="slide" transparent={true} visible={showPolicy}
        onRequestClose={() => {
          setShowPolicy(false)
        }}
      >
          <View style={{backgroundColor:'#fff', flexDirection:'row', justifyContent:'flex-end' }}>
            <Button appearance='ghost' status='basic' size='medium' accessoryLeft={CloseXIcon} onPress={() => setShowPolicy(false)}>
            </Button>
          </View>

        <View style={{flex:1, backgroundColor:'#fff'}}>
          <WebView source={{ uri: 'https://davetlimsiniz.com/policy' }} style={{ marginTop: 0 }} />          
        </View>
  
      </Modal>
    </View>
  );
}
/* Styles */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 26,
    paddingVertical:50
    
  },
  setting: {
    padding: 16,
  },
});

export default Settings;