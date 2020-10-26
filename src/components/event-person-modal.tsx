import React from 'react';
import {View, ScrollView, StyleSheet, TouchableHighlight, Dimensions, BackHandler, Alert} from 'react-native'
import {Modal, Button, Text} from '@ui-kitten/components';
import {TextField} from '../components/textfield'
import {KeyboardView} from '../components/keyboard-view';
import {CloseXIcon} from '../components/icons'


const deviceHeight = Dimensions.get('window').height;
const deviceWidth = Dimensions.get('window').width;
let  backHandler;
//let selectedPerson;


export default class EventPersonModal extends React.Component {
  setPersonModalShow = (visible) => {
    this.setState({ showModal: visible });
    backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      this.backAction
    );
  }
  backAction = () => {
    Alert.alert("Onay", "İşlem iptal edilecek emin misiniz ?", [
      {
        text: "Hayır",
        onPress: () => null,
        style: "cancel"
      },
      { text: "Tamam", onPress: () => {this.setPersonModalShow(false); backHandler.remove();} }
    ]);
    return true;
  };

  constructor(props) {
    super(props)
    console.log(this.props)

    this.state = {
      showModal: this.props.show,
      persons: this.props.personsList,
      personIndex: this.props.selectedPersonIndex,
      selectedPerson: ''
    }
  }

  componentDidMount() {
    
    setTimeout(() => {
      this.setState({
        persons: this.props.personsList,
        personIndex: this.props.selectedPersonIndex,
      })

      if(this.state.personIndex > -1) {
        this.setState({
          selectedPerson: this.props.personsList[this.props.selectedPersonIndex]
        })
      }
      
    }, 1000);




    backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      this.backAction
    );
  }

  componentWillUnmount() {
    backHandler.remove();
  }

  render() {
    return (
      <KeyboardView>
          <ScrollView>
              <Modal
                visible={this.state.showModal}
                backdropStyle={{ backgroundColor: 'rgba(0, 0, 0, 0.5)'}}
                onBackdropPress={() => {
                  this.setPersonModalShow(false)
                }}
              >
              <View style={styles.centeredView}>
                  <View style={styles.modalView}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignContent:'center' }}>
                      <Text style={styles.headerText}> DAMAT/GELİN/YAKIN EKLE</Text>
                        <Button
                          appearance="ghost"
                          accessoryRight={CloseXIcon}
                          onPress={() => this.backAction()}
                          status="basic">
                        </Button>
                    </View>
                      <TextField
                      label={"AD"}
                      validate={'required'}
                      placeholder={'Ad'}
                      //value={this.state.selectedPerson && this.state.selectedPerson.firstName}
                      //onChangeText={value => this.setState({selectedPerson: {firstName: value} })} 
                      autoCapitalize={'words'} />

                      <TextField
                      label={"SOYAD"}
                      validate={'required'}
                      placeholder={'Soyad'}
                      //value={this.state.selectedPerson && this.state.selectedPerson.lastName}
                      //onChangeText={value => this.setState({selectedPerson: {lastName: value} })} 
                      autoCapitalize={'words'} />

                      <TextField
                      label={"YAKINLIK"}
                      validate={'required'}
                      placeholder={'Yakınlık Derecesi örn: Baba, Anne'}
                      //value={this.state.selectedPerson && this.state.selectedPerson.relative}
                      //onChangeText={value => this.setState({selectedPerson: {relative: value} })} 
                      autoCapitalize={'words'} />
                      
                      <Button style={styles.addPersonBtn} onPress={() => { this.setPersonModalShow(false)}}>
                      Hide Modal
                      </Button>

                  </View>
                </View>
              </Modal>
              <View style={[styles.centeredView, {marginBottom:5}]}>
                <Button onPress={() => { this.setPersonModalShow(true); this.setState({personIndex: -1}) }}>
                  Yeni Ekle 
                </Button>
              </View>
          </ScrollView>

      </KeyboardView>
    )
  }
}

const styles = StyleSheet.create(
  {
    centeredView: {
      flex: 1,
      justifyContent: "flex-start",
      alignItems: "stretch",
      marginTop: 0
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
      alignContent:'center',
      alignItems:'center',
      color: "#666",
      alignSelf:'center',
      
    }

  }
)