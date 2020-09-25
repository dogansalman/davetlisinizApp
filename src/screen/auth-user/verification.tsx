import React from "react";
import {
  StyleSheet,
  View,
  TouchableOpacity,
  TouchableWithoutFeedback,
} from "react-native";
import { Button, Input, Text, Icon } from "@ui-kitten/components";
import { ImageOverlay } from "../../components/image-overlay.component";
import { KeyboardAvoidingView } from "../../components/keyboard-awarescroll";
import UserAuth from "../../services/user-auth";
import { showToastr } from "../../services/toastr";
import LoaderContext from "../../components/loader-context";


const onChangePhoneButtonPress = (navigation): void => {
  console.log(navigation)
  navigation && navigation.navigate('ChangePhone');
};


export default class extends React.Component {
  static contextType = LoaderContext;

  constructor(props) {
    super(props);
    this.state = {
      verification_code: "",
    };
  }

  renderIcon = (props) => (
    <TouchableWithoutFeedback onPress={this.onReSendButtonPress}>
      <Icon {...props} name="refresh-outline" />
    </TouchableWithoutFeedback>
  );
  // Hide Loader
  componentDidMount() {
    this.context.setVisible({ visible: false });
  }
  userAuth = new UserAuth();

  onVerificationButtonPress = (): void => {
    if (!this.state.verification_code) {
      showToastr("Doğrulama kodunu giriniz.", "error");
      return;
    }
    // OTP validity date check
    this.context.setVisible({ visible: true });

    this.userAuth
      .Verify(this.state.verification_code)
      .then(() => {
        showToastr("Hesabınız doğrulandı.", "success");
        this.context.setVisible({ visible: false });
      })
      .catch((err) => {
        this.context.setVisible({ visible: false });
        showToastr(err, "error");
      });
  };

  onLogOutButtonPress = (): void => {
    this.context.setVisible({ visible: true });
    this.userAuth
      .LogOut()
      .then(() => {
        this.context.setVisible({ visible: false });
      })
      .finally(() => this.context.setVisible({ visible: false }));
  };

  onReSendButtonPress = (): void => {
    this.context.setVisible({ visible: true });
    this.userAuth
      .reSendOTP()
      .then(() => {
        setTimeout(() => {
          this.context.setVisible({ visible: false });
          showToastr("Doğrulama kodu gönderildi.", "success");
        }, 3000);
      })
      .catch((err) => {
        this.context.setVisible({ visible: false });
        showToastr(err, "error");
      });
  };

  render() {
    return (
      <KeyboardAvoidingView>
        <ImageOverlay
          style={styles.container}
          source={require("../../assets/images/image-background.png")}
        >
          <Text style={styles.verificationLabel} category="h2" status="control">
            Telefon Numaranızı Doğrulayın !
          </Text>
          <Text style={styles.enterCodeLabel} status="control">
            Lütfen doğrulama kodunuzu giriniz.
          </Text>
          <View style={styles.formContainer}>
            <Input
              size="large"
              status="control"
              keyboardType={"numeric"}
              placeholder="Onay Kodu"
              accessoryRight={this.renderIcon}
              onChangeText={(value) =>
                this.setState({ verification_code: value })
              }
            />
          </View>

          <Button
            size="giant"
            onPress={() => this.onVerificationButtonPress()}
          >
            DOĞRULA
          </Button>

          <TouchableOpacity
            style={styles.tinyButtonContainer}
            activeOpacity={0.8}
            onPress={() => onChangePhoneButtonPress(this.props.navigation)}
          >
            <Text style={styles.tinyButton}>Gsm Numarasını Değiştir</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.tinyButtonContainer}
            activeOpacity={0.8}
            onPress={this.onLogOutButtonPress}
          >
            <Text style={styles.tinyButton}>Oturumu Kapat</Text>
          </TouchableOpacity>
        </ImageOverlay>
      </KeyboardAvoidingView>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 24,
  },
  formContainer: {
    flex: 1,
    justifyContent: "space-between",
    marginTop: 24,
  },
  verificationLabel: {
    zIndex: 1,
    alignSelf: "center",
    marginTop: 24,
  },
  enterCodeLabel: {
    zIndex: 1,
    alignSelf: "center",
    marginTop: 64,
  },
  tinyButtonContainer: {
    alignItems: "center",
    marginTop: 10,
    padding: 5,
  },
  tinyButton: {
    color: "#d5d5d5",
    fontSize: 14,
    marginVertical: 0,
  },
});
