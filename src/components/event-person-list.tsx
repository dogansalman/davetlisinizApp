import React from 'react';
import {ListRenderItemInfo, View, ScrollView} from 'react-native';
import { Avatar, Button, ListItem, List } from '@ui-kitten/components';
import {EventPerson} from '../model/event-person';

const removeEventPerson = (props, index) => {
  props.removeEventPerson(index)
}

const removeEventPersonButton = (props, index) => (
  <Button size='tiny' onPress={() => removeEventPerson(props, index)}>
    SİL
  </Button>
);

const ItemImage = () => (
  <Avatar
    style={{ tintColor: null }}
    source={require('../assets/images/header_bg.png')}
  />
);

const renderItem = (info: ListRenderItemInfo<EventPerson>, props, index) => {

  return(
    <ListItem
    title={info.item.fullName}
    description=''
    accessoryLeft={ItemImage}
    accessoryRight={() => removeEventPersonButton(props, index)}
    onPress={() => {
      props.modalRef.setState({selectedPerson: info.item})
      props.modalRef.setPersonModalShow(true);
    }}
  />
  )
}


export const PersonInList = (props): React.ReactElement => {
    return (
      <ScrollView nestedScrollEnabled={true} directionalLockEnabled={true} >
        <List
            data={props.eventPersons.length && props.eventPersons ? props.eventPersons: []}
            renderItem={(i) => renderItem(i, props, i.index)}
            extraData={props}
        >
        </List>
      </ScrollView>
    )
}
