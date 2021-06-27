import React from 'react';
import { View, StyleSheet, Dimensions, Alert, Platform, ScrollView, } from 'react-native'
import { Button, Text, Toggle, Input} from '@ui-kitten/components';
import { TextField } from '../../../components/textfield'
import { KeyboardView } from '../../../components/keyboard-view';
import { CloseXIcon, ArrowDownWardOutlineIcon } from '../../../components/icons'
import { EventPersonModel } from '../../../model/event-person-model';
import {Picker} from '@react-native-picker/picker';
import ProfileAvatarPhotoPicker from './profile-avatar-picker.component';
import { SafeAreaView } from 'react-native-safe-area-context';
import Modal from 'react-native-modal';

const deviceHeight = Dimensions.get('window').height;
const deviceWidth = Dimensions.get('window').width;


/* TODO
 Function component'e çevirilecek. PersonelList ile birlikte çalıştığı için sorun yaşanıyor.
 Function component'i ref olarak bir başka component'ın içine props olarak gönderemiyoruz.
 Sorun olmaz çözülmeyecek birşey değil ancak bir çok yeri yeniden düşünmek gerekiyor.
*/

export default class EventPersonModal extends React.Component { 
  
  
     
  
  /* Toggle Modal  */
  setPersonModalShow = (visible) => {
    this.setState({ showModal: visible });
  };

  /* Native Back Action Handling */
  backAction = () => {
    Alert.alert("Onay", "İşlem iptal edilecek emin misiniz ?", [
      {
        text: "Hayır",
        onPress: () => null,
        style: "cancel"
      },
      { text: "Tamam", onPress: () => { this.setPersonModalShow(false); } }
    ]);
    return true;
  };

  /* Validation EventPerson */
  validateEventPerson = () => {
    
    if(this.state.has_bank_account) {
      if(!this.state.selectedPerson.iban || !this.validIban(this.state.selectedPerson.iban)) return true;
    }

    return (!this.state.selectedPerson || !this.state.selectedPerson.firstName || !this.state.selectedPerson.lastName)
  }

  /* Change Profile Photo */
  setPhoto = (uri) => {
    this.setState({ selectedPerson: { ...this.state.selectedPerson, photo: uri } })
  }

  /* Done Button Press  */
  doneButtonPress = () => {

    this.setPersonModalShow(false);

    /* Validate */
    if (this.validateEventPerson()) return;

    const _person = new EventPersonModel(this.state.selectedPerson.firstName, this.state.selectedPerson.lastName, this.state.selectedPerson.photo, this.state.selectedPerson.description, this.state.selectedPerson.iban);

    /* Update or Add Event Person  */
    const idx = this.state.selectedIndex;
    idx === -1 ? this.props.addEventPersonPress(_person) : this.props.updateEventPerson(_person, this.state.selectedIndex)

  }
  
  /* Add New Event Person Press */
  addNewPerson = () => {
    this.setPersonModalShow(true);
    this.setState({ 'selectedPerson': '' })
    this.setState({ 'selectedIndex': -1 })
    this.setState({ 'iban': 'TR' })
    this.setState({ '': -1 })
    this.setState({ 'has_bank_account': false })
  }

  setBankAccount = (hasBankAccount) => {
    this.setState({ 'has_bank_account': hasBankAccount })
  }

  validIban = (iban) => {
    return iban.replace(/\s/g, '').match(/^(TR)\d{24}/g)
  }

  formatIban = (iban) => {
    if(!iban) return;
    iban = iban.toUpperCase();
    let regex1 = /[^\dA-Z]/g;
    let regex2 = /(.{4})/g;
    return iban.replace(regex1, '').replace(regex2, '$1 ').trim();
  };

  setIBAN = (value) => {
    const _value = "TR" + value.replace(/\s/g, "").substr(2)
    const formattedIban = this.formatIban(_value);
    this.setState({iban: formattedIban});
    this.setState({ selectedPerson: { ...this.state.selectedPerson, iban: formattedIban} })
  }

  onSelectPersonType = (ptype, selectedIndex) => {
    this.setState({ selectedPerson: { ...this.state.selectedPerson, description: selectedIndex < 1 ? '': ptype  } })
  }

  setPlaceholderbyType = () => {
    const placeholders = {
      'Düğün': 'Örnek: Gelinin Annesi',
      'Nişan': 'Açıklama',
      'Doğum Günü': 'Açıklama',
      'Açılış': 'Açıklama'
    }
    return placeholders[this.props.eventType]
  }

  constructor(props) {
    super(props)
    this.state = {
      showModal: this.props.show,
      selectedPerson: this.props.selectedPerson,
      eventPersons: this.props.eventPersons,
      selectedIndex: this.props.selectedIndex,
      iban: this.props.selectedPerson && this.props.selectedPerson ?  this.props.selectedPerson.iban : 'TR',
      has_bank_account: this.props.selectedPerson && this.props.selectedPerson.iban ? true : false,
    };
  }

  render() {
    return (
      
        <Modal
          coverScreen={true}
          isVisible={this.state.showModal}
          backdropColor={'#dfe6e9'}
          backdropOpacity={0}
          onSwipeComplete={() => this.setPersonModalShow(false)}
          style={{justifyContent: 'flex-end', margin: 0}}
          onBackButtonPress={() => this.backAction()}
        >
        <SafeAreaView style={{flex:1}}>
        <ScrollView style={{flex:1}}>
              <View style={styles.centeredView}>
                <View style={styles.modalView}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignContent: 'center' }}>
                    <Text style={styles.headerText}> KİŞİ EKLE</Text>
                    <Button appearance="ghost" accessoryRight={CloseXIcon} onPress={() => this.setPersonModalShow(false)} status="basic"></Button>
                  </View>
                  <ProfileAvatarPhotoPicker setPhoto={this.setPhoto} eventPerson={this.state.selectedPerson}></ProfileAvatarPhotoPicker>
                
                  { this.props.eventType == "Düğün" && <Text style={{}} category='label' appearance='hint'>
                    SEÇİN
                    </Text>}
            
                  { (this.props.eventType == "Düğün") && <View style={ Platform.OS == 'android' ?  styles.pickerContainer: null}>
                      <Picker
                          selectedValue={ ['Gelin', 'Damat'].includes(this.state.selectedPerson?.description) ? this.state.selectedPerson?.description : 'Diger' }
                          selectedValue={ this.state.selectedPerson?.description }
                          mode='dropdown'
                          itemStyle={ Platform.OS == 'android' ?  styles.pickerItem : null}
                          style={Platform.OS == 'android' ?  styles.pickerStyle : null}
                          onValueChange={(itemValue, itemIndex) => this.onSelectPersonType(itemValue, itemIndex)}>
                          <Picker.Item color='#8F9BB3' label="Diğer" value="Diger" />
                          <Picker.Item color='#8F9BB3' label="Gelin" value="Gelin" />
                          <Picker.Item color='#8F9BB3' label="Damat" value="Damat" />
                      </Picker>
                      { Platform.OS == 'android' && <ArrowDownWardOutlineIcon style={styles.pickerIcon} fill='#666' width='15' height='15' ></ArrowDownWardOutlineIcon>}
                    </View> }
                  { ((this.props.eventType == "Düğün" &&  ['Gelin', 'Damat'].includes(this.state.selectedPerson?.description) == false ) || this.props.eventType != "Düğün")  && <TextField
                    label={"AÇIKLAMA"}
                    placeholder={this.setPlaceholderbyType()}
                    val={this.state.selectedPerson && this.state.selectedPerson.description}
                    value={this.state.selectedPerson && this.state.selectedPerson.description}
                    onChangeText={value => this.setState({ selectedPerson: { ...this.state.selectedPerson, description: value } })}
                    autoCapitalize={'words'} />
                  }
                    
                  <TextField
                    label={"AD"}
                    validate={'required'}
                    placeholder={'Ad'}
                    val={this.state.selectedPerson && this.state.selectedPerson.firstName}
                    value={this.state.selectedPerson && this.state.selectedPerson.firstName}
                    onChangeText={value => this.setState({ selectedPerson: { ...this.state.selectedPerson, firstName: value } })}
                    autoCapitalize={'words'} />

                  <TextField
                    label={"SOYAD"}
                    validate={'required'}
                    placeholder={'Soyad'}
                    val={this.state.selectedPerson && this.state.selectedPerson.lastName}
                    value={this.state.selectedPerson && this.state.selectedPerson.lastName}
                    onChangeText={value => this.setState({ selectedPerson: { ...this.state.selectedPerson, lastName: value } })}
                    autoCapitalize={'words'} />

                  
                  <Toggle style={{justifyContent: 'flex-start', marginTop:15, marginBottom:15}} checked={this.state.has_bank_account} onChange={this.setBankAccount}>
                    Banka Hesap Bilgisi Ekle
                  </Toggle>


                  {this.state.has_bank_account &&  <View style={{flexDirection:'column'}}>
                    <Input
                      label={"IBAN"}
                      placeholder={'TR33000 61005 1978 6457 8413 26'}
                      value={this.state.iban}
                      keyboardType='number-pad'
                      onChangeText={value => this.setIBAN(value)}
                      maxLength={32}
                      editable={false}
                      autoCapitalize={'words'} />
                    </View>}
                  <Button disabled={this.validateEventPerson()} onPress={this.doneButtonPress}>TAMAM</Button>  
                </View>
              </View>    
          
        </ScrollView>
        </SafeAreaView>
        </Modal>  
     
    )
  }
}

const styles = StyleSheet.create(
  {
    pickerContainer: {
      borderWidth: 1,
      width: Dimensions.get('window').width - 30,
      borderColor: "#E4E9F2",
      borderRadius:2,
      backgroundColor: "#F7F9FC",
      marginTop: 10,
      marginBottom:5,
      height:40,
      paddingTop:3
    },
    pickerItem: {
      backgroundColor: "#F7F9FC", color: "#666",  fontSize:17, padding:8
    },
    pickerStyle: {
      height: 30, backgroundColor:'#F7F9FC', width: Dimensions.get('screen').width -30 , padding:10
    },
    pickerIcon: {
      position: "absolute",
      bottom: 5,
      right: 10,
    },
    centeredView: {
      flex: 1, 
      alignItems: 'center',
      justifyContent: 'center'
    },
    modalView: {
      margin: 10,
      backgroundColor: "white",
      borderRadius: 10,
      minHeight: deviceHeight,
      width: deviceWidth,
      padding: 15,
      alignItems: "stretch",
      shadowColor: "#000",
      shadowOffset: {
        width: 2,
        height: 2
      },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      elevation: 5
    },
    addPersonBtn: {
      backgroundColor: '#27ae60',
      shadowOffset: {
        width: 0,
        height: 0
      },
      shadowOpacity: 0,
      elevation: 0,
      borderColor: '#27ae60'
    },

    textStyle: {
      color: "white",
      fontWeight: "bold",
      textAlign: "center"
    },
    modalText: {
      marginBottom: 15,
      textAlign: "center"
    },
    headerText: {
      fontSize: 16,
      textAlign: "center",
      alignContent: 'center',
      alignItems: 'center',
      color: "#666",
      alignSelf: 'center',

    }

  }
)