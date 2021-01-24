import React, {useContext} from "react";""
import { ScrollView, StyleSheet } from "react-native";
import { Layout, Divider, Toggle } from "@ui-kitten/components";
import { Setting } from "../../components/settings-section.component";
import * as firebase from 'firebase'
import {showToastr} from '../../services/toastr'
import {UserProfileContext } from '../../components/profile-context';

export const Settings = (props): React.ReactElement => {
  
  const {profile} = useContext(UserProfileContext);
  
  /* Logout */
  const onLogoutButtonPress = (): void => {
    firebase.auth().signOut().then(r => {
    }).catch(error => {
      showToastr('Oturumunuz kapatılamadı! ', 'error')
    })
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Layout style={styles.layoutSectionHeader}>
        <Divider></Divider>
      </Layout>
      <Layout style={styles.layoutSection}>
        <Setting style={styles.setting} hint="Şifre Değiştir" onPress={() => props.navigation.navigate('ChangePass')} />
        <Setting style={[styles.setting, styles.section]} hint="Gsm Numarasını Değiştir" onPress={() => props.navigation.navigate('ChangePhone')}/>
        <Setting style={styles.setting} hint="Gizlilik ve Kullanım Koşulları" />
        <Setting style={[styles.setting, styles.section]}hint="Bildirimleri Aç">
          <Toggle />
        </Setting>
        {profile.public_to_invitation && <Setting style={styles.setting}  hint="Özel Davetli Bölge İzinleri" onPress={() => props.navigation.navigate('PublicInvitationPlace')}></Setting>}
        <Setting style={styles.setting} hint="Oturumu Kapat" onPress={onLogoutButtonPress} />
      </Layout>
    </ScrollView>
  );
}
/* Styles */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  setting: {
    padding: 16,
  },
  section: {
    paddingTop: 32,
  },
  contentContainer: {
    paddingBottom: 24,
  },
  layoutSection: {
    flex: 1,
    backgroundColor: "#ffffff",
    paddingHorizontal: 26,
    marginTop: 10,
  },
  layoutSectionHeader: {
    flex: 1,
    backgroundColor: "#ffffff",
    marginTop: 60,
  },
});

export default Settings;