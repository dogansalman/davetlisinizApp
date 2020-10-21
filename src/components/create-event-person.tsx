import React from 'react';
import {ListRenderItemInfo} from 'react-native';
import { Avatar, Button, ListItem, List } from '@ui-kitten/components';
import {EventPerson} from '../model/event-person';

const InstallButton = () => (
  <Button size='tiny'>
    INSTALL
  </Button>
);

const ItemImage = () => (
  <Avatar
    style={{ tintColor: null }}
    source={require('../assets/images/header_bg.png')}
  />
);

const renderItem = (info: ListRenderItemInfo<EventPerson>): React.ReactElement => (
    <ListItem
      title={info.item.fullName}
      description=''
      accessoryLeft={ItemImage}
      accessoryRight={InstallButton}
    />
);

export const PersonInList = (props): React.ReactElement => {
    return (
      <List
          data={props.eventPersons.length && props.eventPersons ? props.eventPersons: []}
          renderItem={renderItem}>
      </List>
    )
}
