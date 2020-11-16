import React from 'react';
import {ListRenderItemInfo, View} from 'react-native';
import {CloseXIcon} from '../../../components/icons';
import { Avatar, Button, ListItem, List } from '@ui-kitten/components';
import {EventPersonModel} from '../../../model/event-person-model';

/* Remove EventPerson From List  */
const removeEventPerson = (props, index) => {
  props.removeEventPerson(index)
}

/* Remove Event Person Button Press  */
const removeEventPersonButton = (props, index) => (
  !props.disableEdit && <Button size='small'  accessoryLeft={CloseXIcon} onPress={() => removeEventPerson(props, index)}></Button>
);

/* Get Profile Image  */
const profileImage = (info) => {
  if(info.photo) {
    return {uri: info.photo}
  }
  return require('../../../assets/images/profile-photo.jpg');
}


/* ReactElement EventPerson Image Avatar */
const ItemImage = (info) => (
  
  <Avatar
    style={{ tintColor: null }}
    source={profileImage(info)}
  />
);

/* Render EventPerson in List */
const renderItem = (info: ListRenderItemInfo<EventPersonModel>, props, index) => {
  return(
    <ListItem
    title={info.item.fullName && info.item.fullName}
    description={info.item.relative && info.item.relative}
    accessoryLeft={() => ItemImage(info.item)}
    accessoryRight={() => removeEventPersonButton(props, index)}
    onPress={() => {
      if(props.disableEdit) return;
      props.modalRef.setState({selectedPerson: info.item})
      props.modalRef.setState({eventPersons: props.eventPersons})
      props.modalRef.setState({selectedIndex: index})
      props.modalRef.setPersonModalShow(true);
    }}
  />
  )
}

/* Person List ReactElement */
export const PersonInList = (props): React.ReactElement => {
    return (
      <View style={{ height: 'auto', flex: 0 }}  >
        <List
            data={props.eventPersons.length && props.eventPersons ? props.eventPersons: []}
            renderItem={(i) => renderItem(i, props, i.index)}
            extraData={props}
        >
        </List>
      </View>
    )
}
