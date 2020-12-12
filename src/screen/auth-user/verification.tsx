import React, {useContext, useState, useEffect} from "react";
import {
  StyleSheet,
  View,
  TouchableOpacity,
  TouchableWithoutFeedback,
} from "react-native";
import { Button, Input, Text, Icon } from "@ui-kitten/components";
import { ImageOverlay } from "../../components/image-overlay.component";
import { KeyboardAvoidingView } from "../../components/keyboard-awarescroll";
import {logOut, reSendOTP, Verify } from "../../services/user-auth";
import { showToastr } from "../../services/toastr";
import {LoaderContext} from "../../components/loader-context";


const Verification = (props): React.ReactElement => {
  const {setVisible} = useContext(LoaderContext);
  const [verification_code, setVerificationCode] = useState(null)

  const renderIcon = (props) => (
    <TouchableWithoutFeedback onPress={onReSendButtonPress}>
      <Icon {...props} name="refresh-outline" />
    </TouchableWithoutFeedback>
  );
  const onVerificationButtonPress = (): void => {
    if (!verification_code) {
      showToastr("Doğrulama kodunu giriniz.", "error");
      return;
    }
    // OTP validity date check
    setVisible(true)

    Verify(verification_code)
      .then(() => {
        showToastr("Hesabınız doğrulandı.", "success");
        setVisible(false)
      })
      .catch((err) => {
        setVisible(false)
        showToastr(err, "error");
      });
  };

  const onLogOutButtonPress = (): void => {
    setVisible(true)
      logOut()
      .then(() => {
        setVisible(false)
      })
      .finally(() => setVisible(false));
  };

  const onReSendButtonPress = (): void => {
    setVisible(true)
      reSendOTP()
      .then(() => {
        setTimeout(() => {
          setVisible(false)
          showToastr("Doğrulama kodu gönderildi.", "success");
        }, 3000);
      })
      .catch((err) => {
        setVisible(false)
        showToastr(err, "error");
      });
  };

  useEffect(() => {
    setVisible(false);
  }, [])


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
            accessoryRight={renderIcon}
            onChangeText={(value) => setVerificationCode(value) }
          />
        </View>

        <Button
          size="giant"
          onPress={() => onVerificationButtonPress()}
        >
          DOĞRULA
        </Button>

        <TouchableOpacity
          style={styles.tinyButtonContainer}
          activeOpacity={0.8}
          onPress={() => props.navigation.navigate('ChangePhone')}
        >
          <Text style={styles.tinyButton}>Gsm Numarasını Değiştir</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tinyButtonContainer}
          activeOpacity={0.8}
          onPress={onLogOutButtonPress}
        >
          <Text style={styles.tinyButton}>Oturumu Kapat</Text>
        </TouchableOpacity>
      </ImageOverlay>
    </KeyboardAvoidingView>
  );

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

export default Verification