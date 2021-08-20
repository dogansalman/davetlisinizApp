import React from 'react';
import {View, TouchableOpacity} from 'react-native';
import {CloseXIcon, BankIcon} from '../../../components/icons';
import { Avatar, Button, Text} from '@ui-kitten/components';
//import Clipboard from 'expo-clipboard';
/// TODO clipboard SDK42 de çalışmıyor geçiçi olarak react-native kullanılmakta.
import { Clipboard } from 'react-native'

/* Remove Event Person Button Press  */
const RemoveEventPersonButton = (props): React.ReactElement => (
  <Button size='tiny'  accessoryLeft={CloseXIcon} onPress={() => props.removePerson(props.index)}></Button>
);

const copyToClipboard = (str) => {
  Clipboard.setString(str);
}

/* Get Profile Image  */
const profileImage = (info) => {
  if(info.photo) {
    return {uri: info.photo_thumbnail || info.photo}
  }
  return require('../../../assets/images/profile-photo.jpg');
}

/* Open person modal with detail */
const openPersonDetail = (props, index, person) => {
  if(props.disableEdit) return;
    props.modalRef.current.setState({selectedPerson: person})
    props.modalRef.current.setState({eventPersons: props.eventPersons})
    props.modalRef.current.setState({selectedIndex: index})
    props.modalRef.current.setPersonModalShow(true);
}

const IbanView = (props): React.ReactElement => {
  if(props.iban) {
    return (
      <TouchableOpacity delayPressIn={0} onPress={() => copyToClipboard(props.iban)}>
        <View style={{justifyContent:'flex-start', flexDirection:'row'}}>
          <View>
            <BankIcon  width={20} height={20} fill={'#666'} name='credit-card-outline'></BankIcon>
          </View>
          <View>
            <Text style={{fontWeight:'bold'}} category='label'> {props.iban} </Text>         
          </View>
        </View>
      </TouchableOpacity>
    )
  }
  return (null)
}

/* Person List ReactElement */
export const PersonInList = (props): React.ReactElement => {
    return  props.eventPersons.length > 0 ?  props.eventPersons.map((item, index) => 
    <TouchableOpacity style={{flexDirection:'column', justifyContent:'flex-start' }} disabled={props.disableEdit} key={index} onPress={() => openPersonDetail(props, index, item)} >
    <View style={{ height: 'auto', marginTop:20, justifyContent:'flex-start', flexDirection:'row' }}>
        <View>
          <Avatar source={profileImage(item)} />
        </View>
        <View style={{paddingLeft:5}}>
          <Text>{item.fullName || (item.firstName + " " + item.lastName)}</Text>
          <Text style={{fontWeight:'bold'}} category='label'>{item.description}</Text>
          <IbanView iban={item?.iban}></IbanView>
        </View>
         {!props.disableEdit &&  <View style={{marginLeft: 'auto', alignSelf:'center'}}>
          <RemoveEventPersonButton removePerson={props.removeEventPerson} item={item} index={index}></RemoveEventPersonButton>
        </View>}
    </View>
    </TouchableOpacity>
    ) : null
}
