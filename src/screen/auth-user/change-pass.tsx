import React from "react";
import { ScrollView, View, StyleSheet, Alert } from "react-native";
import { Button, Layout, Divider, Text, Icon } from "@ui-kitten/components";
import * as firebase from "firebase";
import { KeyboardView } from "../../components/keyboard-view";
import LoaderContext from "../../components/loader-context";
import { TextField } from "../../components/textfield";
import { Validation } from "../../components/validation";
import { showToastr } from "../../services/toastr";
import UserAuth from "../../services/user-auth";

export default class ChangePass extends React.Component {
  static contextType = LoaderContext;

  userAuth = new UserAuth();
  componentDidMount() {
    //this.context.setVisible({visible: false})
  }

  onChangePassButtonPress = (): void => {
    if (this.state.new_password != this.state.reply_password) {
      showToastr("Şifre tekrarı hatalı", "info");
      return;
    }

    Validation([
      { password: this.state.password },
      { password: this.state.new_password },
      { password: this.state.reply_password },
    ])
      .then(() => {
        this.context.setVisible({ visible: true });

        const user = firebase.auth().currentUser;
        const credential = firebase.auth.EmailAuthProvider.credential(
          user.email,
          this.state.password
        );

        user
          .reauthenticateWithCredential(credential)
          .then(() => {
            this.userAuth
              .changePass(this.state.password, this.state.new_password)
              .then(() => {
                this.props.navigation.goBack();
                showToastr("Şifre güncellendi", "success");
                this.context.setVisible({ visible: false });
              })
              .catch((err) => {
                this.context.setVisible({ visible: false });
                showToastr(err, "error");
              });
          })
          .catch((err) => {
            this.context.setVisible({ visible: false });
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
          });
      })
      .catch((err) => {
        showToastr(err, "error");
        this.context.setVisible({ visible: false });
      });
  };

  constructor(props) {
    super(props);
    this.state = {
      password: null,
      reply_password: null,
      new_password: null,
    };
  }
  render() {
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
              val={this.state.password}
              onChangeText={(value) => this.setState({ password: value })}
              placeholder={"*****"}
              autoCapitalize={"words"}
            />

            <TextField
              label={"Yeni Şifre"}
              validate={"password"}
              val={this.state.new_password}
              secureTextEntry={true}
              onChangeText={(value) => this.setState({ new_password: value })}
              placeholder={"*****"}
              autoCapitalize={"words"}
            />

            <TextField
              label={"Yeni Şifre (Tekrar)"}
              validate={"password"}
              val={this.state.reply_password}
              secureTextEntry={true}
              onChangeText={(value) => this.setState({ reply_password: value })}
              placeholder={"*****"}
              autoCapitalize={"words"}
            />
          </View>
        </ScrollView>

        <View style={styles.footerContainer}>
          <Button
            style={styles.doneButton}
            onPress={this.onChangePassButtonPress}
          >
            TAMAM
          </Button>
        </View>
      </KeyboardView>
    );
  }
}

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
