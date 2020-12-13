import React, {useEffect, useContext, useState} from "react";
import {useFocusEffect} from '@react-navigation/native';
import { ScrollView, View, StyleSheet} from "react-native";
import { Button, Layout, Divider, Text } from "@ui-kitten/components";
import * as firebase from "firebase";
import { KeyboardView } from "../../components/keyboard-view";
import {LoaderContext} from "../../components/loader-context";
import { TextField } from "../../components/textfield";
import { Validation } from "../../components/validation";
import { showToastr } from "../../services/toastr";
import {changePass} from '../../services/user-auth';

export const ChangePassScreen = (props): React.ReactElement => {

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
    <KeyboardView>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
      >
        <Layout style={styles.layoutSectionHeader}>
          <Divider></Divider>
        </Layout>

        <Layout style={styles.layoutSection} level="1">
          <Divider></Divider>
        </Layout>

        <View style={[styles.formContainer]}>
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
      </ScrollView>

      <View style={styles.footerContainer}>
        <Button
          style={styles.doneButton}
          onPress={onChangePassButtonPress}
        >
          TAMAM
        </Button>
      </View>
    </KeyboardView>
  );
}

export default ChangePassScreen;

/* Styles */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  layoutSectionHeader: {
    flex: 1,
    backgroundColor: "#ffffff",
    marginTop: 60,
  },
  contentContainer: {
    paddingBottom: 24,
  },
  layoutSection: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    marginTop: 10,
  },
  formContainer: {
    marginTop: 25,
    paddingHorizontal: 16,
  },
  description: {
    flex: 1,
    marginHorizontal: 8,
    marginTop: 10,
    padding: 5,
    backgroundColor: "#ffffff",
  },
  doneButton: {
    marginTop: 24,
  },
  footerContainer: {
    padding: 16,
    backgroundColor: "white",
  },
});
