import React from 'react';
import {View, TouchableOpacity} from 'react-native';
import {CloseXIcon} from '../../../components/icons';
import { Avatar, Button, Text} from '@ui-kitten/components';

/* Remove Event Person Button Press  */
const RemoveEventPersonButton = (props): React.ReactElement => (
  <Button size='small'  accessoryLeft={CloseXIcon} onPress={() => props.removePerson(props.index)}></Button>
);

/* Get Profile Image  */
const profileImage = (info) => {
  if(info.photo) {
    return {uri: info.photo}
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

/* Person List ReactElement */
export const PersonInList = (props): React.ReactElement => {

    return  props.eventPersons.length > 0 ?  props.eventPersons.map((item, index) => 
    <TouchableOpacity disabled={props.disableEdit} key={index} onPress={() => openPersonDetail(props, index, item)} >
    <View style={{ height: 'auto', marginTop:10, flex: 1, flexDirection:'row' }}>
        <View>
          <Avatar source={profileImage(item)} />
        </View>
        <View style={{paddingLeft:5, alignSelf:'center'}}>
          <Text>{item.fullName || (item.firstName + " " + item.lastName)}</Text>
          <Text style={{fontWeight:'bold'}} category='label'>{item.relative}</Text>
        </View>
         {!props.disableEdit &&  <View style={{marginLeft: 'auto', alignSelf:'center'}}>
          <RemoveEventPersonButton removePerson={props.removeEventPerson} item={item} index={index}></RemoveEventPersonButton>
        </View>}        
    </View>
    </TouchableOpacity>
    ) : null
}
