import React, {useContext, useState} from "react";
import {useFocusEffect} from '@react-navigation/native';
import { SafeAreaView, View, StyleSheet} from "react-native";
import { Button } from "@ui-kitten/components";
import * as firebase from "firebase";
import {LoaderContext} from "../../components/loader-context";
import { TextField } from "../../components/textfield";
import { Validation } from "../../components/validation";
import { showToastr } from "../../services/toastr";
import {changePass} from '../../services/user-auth';
import {KeyboardView} from '../../components/keyboard-view';
import {ScreenHeader} from '../../components/screen-header'
export const ChangePassScreen = (props) => {

  const [password, setPassword] = useState('')
  const [reply_password, setReplyPassword] = useState('');
  const [new_password, setNewPassword] = useState('');

  const {setVisible} = useContext(LoaderContext)

  const onChangePassButtonPress = (): void => {
    if (new_password != reply_password) {
      showToastr("Şifre tekrarı hatalı", "info");
      return;
    }
    setVisible(true)
    Validation([
      { password: password },
      { password: new_password },
      { password: reply_password },
    ])
      .then(() => {
        const user = firebase.auth().currentUser;
        const credential = firebase.auth.EmailAuthProvider.credential(
          user.email,
          password
        );

        user
          .reauthenticateWithCredential(credential)
          .then(() => {
              changePass(password, new_password)
              .then(() => {
                props.navigation.goBack();
                showToastr("Şifre güncellendi", "success");
                setVisible(false)
              })
              .catch((err) => {
                setVisible(false)
                showToastr(err, "error");
              });
          })
          .catch((err) => {
            switch(err.code) {
              case 'auth/network-request-failed':
                showToastr('İsteğiniz zaman aşımına uğradı', 'error')
                break;
              case 'auth/too-many-requests':
                showToastr('Giriş denemesi limiti aşıldı', 'info')
                break;
              case 'auth/invalid-email':
                showToastr('Geçersiz e-posta adresi', 'info')
                break;
              case 'auth/wrong-password':
                showToastr('Mevuct şifre hatalı', 'info')
                break;
              case 'auth/user-not-found':
                showToastr('E-posta veya şifre bilgisi geçersiz', 'info')
                break;
              default:
                showToastr('Ups bir sorun oluştu! Tekrar deneyin.', 'error')
            }
            setVisible(false)
          });
      })
      .catch((err) => {
        showToastr(err, "error");
        setVisible(false)
      });
  };

  useFocusEffect(
    React.useCallback(() => {
        setPassword('');
        setNewPassword('');
        setReplyPassword('')
    }, [])
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor:'#fff' }}>
      <KeyboardView>
        <ScreenHeader title={'Şifre Değiştir'} backPress={props.navigation.goBack}></ScreenHeader>
        <View style={styles.container}>

            <TextField
              label={"Mevcut Şifre"}
              validate={"password"}
              secureTextEntry={true}
              val={password}
              onChangeText={(value) => setPassword(value)}
              placeholder={"*****"}
              autoCapitalize={"words"}
            />

            <TextField
              label={"Yeni Şifre"}
              validate={"password"}
              val={new_password}
              secureTextEntry={true}
              onChangeText={(value) => setNewPassword(value)}
              placeholder={"*****"}
              autoCapitalize={"words"}
            />

            <TextField
              label={"Yeni Şifre (Tekrar)"}
              validate={"password"}
              val={reply_password}
              secureTextEntry={true}
              onChangeText={(value) => {setReplyPassword(value)}}
              placeholder={"*****"}
              autoCapitalize={"words"}
            />

        </View>
        <View style={styles.footerContainer}>
          <Button
            style={styles.doneButton}
            onPress={onChangePassButtonPress}
          >
            TAMAM
          </Button>
        </View>
      
      </KeyboardView>

    </SafeAreaView>
  );
}

export default ChangePassScreen;

/* Styles */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal:24
  },
  description: {
    flex: 1,
    marginHorizontal: 8,
    marginTop: 10,
    padding: 5,
    backgroundColor: "#fff",
  },
  doneButton: {
    marginTop: 24,
  },
  footerContainer: {
    padding: 16,
    backgroundColor: "#fff",
  },
});
