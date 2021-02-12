import React from 'react';
import { View, ScrollView, StyleSheet, Dimensions, Alert, Modal } from 'react-native'
import { Button, Text, Toggle } from '@ui-kitten/components';
import { TextField } from '../../../components/textfield'
import { KeyboardView } from '../../../components/keyboard-view';
import { CloseXIcon } from '../../../components/icons'
import { EventPersonModel } from '../../../model/event-person-model';
import ProfileAvatarPhotoPicker from './profile-avatar-picker.component';
const deviceHeight = Dimensions.get('window').height;
const deviceWidth = Dimensions.get('window').width;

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
    return (!this.state.selectedPerson || !this.state.selectedPerson.firstName || !this.state.selectedPerson.lastName || !this.state.selectedPerson.relative)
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

    const _person = new EventPersonModel(this.state.selectedPerson.firstName, this.state.selectedPerson.lastName, this.state.selectedPerson.photo, this.state.selectedPerson.relative, this.state.selectedPerson.iban);

    /* Update or Add Event Person  */
    const idx = this.state.selectedIndex;
    idx === -1 ? this.props.addEventPersonPress(_person) : this.props.updateEventPerson(_person, this.state.selectedIndex)

  }

  /* Add New Event Person Press */
  addNewPerson = () => {
    this.setPersonModalShow(true);
    this.setState({ 'selectedPerson': '' })
    this.setState({ 'selectedIndex': -1 })
    this.setState({ '': -1 })
    this.setState({ 'has_bank_account': false })
  }

  setBankAccount = (hasBankAccount) => {
    this.setState({ 'has_bank_account': hasBankAccount })
  }

  setIBAN = (value) => {
    // TODO IBAN MASK
    // https://jsfiddle.net/69z2wepo/98924/

    console.log(value)
    let string = value.replace(/-/g, "");
    var regex = /^([^\s]{3})([^\s]{2})([^\s]{4})$/g;
    var match = regex.exec(string);
    if (match) {
      match.shift();
      string = match.join("-")
    }
    console.log()

    this.setState({ssn: string});

    this.setState({ selectedPerson: { ...this.state.selectedPerson, iban: string } })
  }

  constructor(props) {
    super(props)
    this.state = {
      showModal: this.props.show,
      selectedPerson: this.props.selectedPerson,
      eventPersons: this.props.eventPersons,
      selectedIndex: this.props.selectedIndex,
      has_bank_account: this.props.selectedPerson && this.props.selectedPerson.iban ? true : false,
      ssn: ""
    };
  }

  render() {
    return (
      <Modal
      visible={this.state.showModal}
      animationType={'slide'}
      presentationStyle={'fullScreen'}
      onRequestClose={() => this.backAction()}
      >
      <KeyboardView>
        <ScrollView>
            <View style={styles.centeredView}>
              <View style={styles.modalView}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignContent: 'center' }}>
                  <Text style={styles.headerText}> DAMAT/GELİN/YAKIN EKLE</Text>
                  <Button
                    appearance="ghost"
                    accessoryRight={CloseXIcon}
                    onPress={() => this.backAction()}
                    status="basic">
                  </Button>
                </View>
                <ProfileAvatarPhotoPicker setPhoto={this.setPhoto} eventPerson={this.state.selectedPerson}></ProfileAvatarPhotoPicker>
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

                <TextField
                  label={"YAKINLIK"}
                  validate={'required'}
                  placeholder={'Yakınlık Derecesi örn: Baba, Anne'}
                  val={this.state.selectedPerson && this.state.selectedPerson.relative}
                  value={this.state.selectedPerson && this.state.selectedPerson.relative}
                  onChangeText={value => this.setState({ selectedPerson: { ...this.state.selectedPerson, relative: value } })}
                  autoCapitalize={'words'} />

                <Toggle style={{justifyContent: 'flex-start', marginTop:15, marginBottom:15}} checked={this.state.has_bank_account} onChange={this.setBankAccount}>
                  Hesap Bilgisi Ekle
                </Toggle>


                {this.state.has_bank_account &&  <View style={{flexDirection:'column'}}>
                  <TextField
                    label={"IBAN"}
                    validate={''}
                    placeholder={'TR33000 61005 1978 6457 8413 26'}
                    val={this.state.selectedPerson && this.state.selectedPerson.iban}
                    value={this.state.selectedPerson && this.state.selectedPerson.iban}
                    onChangeText={value => this.setIBAN(value)}
                    autoCapitalize={'words'} />
                  </View>}
                <Button disabled={this.validateEventPerson()} onPress={this.doneButtonPress}>TAMAM</Button>  
              </View>
            </View>    
     
        </ScrollView>
      </KeyboardView>
      </Modal>

    )
  }
}



const styles = StyleSheet.create(
  {
    centeredView: {
      flex: 1, 
      alignItems: 'center',
      justifyContent: 'center'
    },
    modalView: {
      margin: 10,
      backgroundColor: "white",
      borderRadius: 10,
      height: deviceHeight,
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