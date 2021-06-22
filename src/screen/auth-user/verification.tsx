import React, {useContext, useState, useEffect} from "react";
import {
  StyleSheet,
  View,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Dimensions,
  SafeAreaView
} from "react-native";
import { Button, Input, Text, Icon } from "@ui-kitten/components";
import {logOut, reSendOTP, Verify, getInvitedEventsFromPhone } from "../../services/user-auth";
import { showToastr } from "../../services/toastr";
import {LoaderContext} from "../../components/loader-context";
import {WavyHeader} from '../../components/wavy-header';
import { UserProfileContext } from '../../components/profile-context';
import {KeyboardView} from '../../components/keyboard-view';

const Verification = (props) => {
  const {setVisible} = useContext(LoaderContext);
  const {profile} = useContext(UserProfileContext);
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
        (async() => await getInvitedEventsFromPhone(profile))()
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
    <SafeAreaView style={{flex:1}}>
      <KeyboardView>
        <View style={styles.container}>
          <WavyHeader
            customStyles={styles.svgCurve}
            customHeight={160}
            customTop={130}
            customBgColor="#EE5253"
            customWavePattern="M0,96L48,112C96,128,192,160,288,186.7C384,213,480,235,576,213.3C672,192,768,128,864,128C960,128,1056,192,1152,208C1248,224,1344,192,1392,176L1440,160L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
          />
          <Text style={styles.verificationLabel} category="h2" status="control">
            Telefon Numaranızı Doğrulayın !
          </Text>
      
          <View style={styles.formContainer}>

          <View style={{marginBottom:20}}>
            <Text style={styles.enterCodeLabel} status="control">
              Lütfen doğrulama kodunuzu giriniz.
            </Text>
          </View>

          <View style={{marginBottom:20}}>
            <Input
              size="large"
              keyboardType={"numeric"}
              placeholder="Onay Kodu"
              accessoryRight={renderIcon}
              onChangeText={(value) => setVerificationCode(value) }
            />
          </View>
          <View style={{marginBottom:20}}>
            <Button size="giant" onPress={() => onVerificationButtonPress()}>DOĞRULA</Button>
          </View>
          
          
          
          </View>
          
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
        </View>
    
      </KeyboardView>
    </SafeAreaView>
  );

}

const styles = StyleSheet.create({
  svgCurve: {
    position: 'absolute',
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 24,
    backgroundColor: '#fff',
  },
  formContainer: {
    flex: 1,
    justifyContent: "center",
    marginTop: 70,
  },
  verificationLabel: {
    zIndex: 1,
    alignSelf: "center",
    marginTop: 24,
  },
  enterCodeLabel: {
    zIndex: 1,
    alignSelf: "center",
    color:'#666',
    marginTop: 64,
  },
  tinyButtonContainer: {
    alignItems: "center",
    marginTop: 10,
    padding: 5,
  },
  tinyButton: {
    color: "#666",
    fontSize: 14,
    marginVertical: 0,
  },
});

export default Verification