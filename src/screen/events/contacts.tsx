import React, { useContext, useEffect, useState } from 'react'
import { FlatList, View, StyleSheet} from 'react-native';
import * as ContactApi from 'expo-contacts';
import { Button, Icon, ListItem,  Divider, Input, Spinner  } from '@ui-kitten/components';
import { LoaderContext } from '../../components/loader-context';

/* Docs
  https://docs.expo.io/versions/latest/sdk/contacts/
 */
export const Contacts = ({ navigation, route }): React.ReactElement => {

  const { setVisible } = useContext(LoaderContext);
  const [contactList, setContactList] = useState([]);
  const [selectedContact, setSelectContact] = useState([]);
  const [offset, setOffset] = useState(0)
  const [loading, setLoading] = useState(false)
  

  const selectContact = (contact) => {
    let _selectedContact = selectedContact;
    let isItemSelected =
      _selectedContact.filter(item => {
        return item.id.includes(contact.id);
      }).length > 0
        ? true
        : false;

    if (isItemSelected) {
      const index = _selectedContact.findIndex(
        obj => obj.id === contact.id
      );
      _selectedContact.splice(index, 1);
    } else {
      _selectedContact.push(contact);
    }
    setSelectContact(_selectedContact);
  }
  const renderItemIcon = (item) => (
    isSelectedContact(item) ? <Icon
    animation='zoom'
    style={{width: 32, height: 32}}
    fill={'#2ecc71'}
    name='person'
    /> : <Icon
        style={{width: 32, height: 32}}
        fill={'#bdc3c7'}
        name='person'
      /> 

  );

  const footerIndicator = () => {
    return loading ? (
      <View style={{ padding: 10}}>
          <View style={{alignContent:'center', alignItems:'center', alignSelf:'center'}}>
            <Spinner style={{alignSelf:'center', alignItems:'center', alignContent:'center'}} status='primary'/>
          </View>
      </View>
    ) : null
  };

  const isSelectedContact = (item) => {
    return selectedContact.filter(o => {
        return o.id === item.id;
      }).length > 0
        ? true
        : false;
  }
  const renderItem = ({ item }) => (
    <ListItem onPress={() => selectContact(item) }
      title={`${item.name} ID: ${item.id}`}
      description={`${item.phoneNumbers && item.phoneNumbers[0].number} ${item.id}`}
      accessoryLeft={() => renderItemIcon(item)}
    />
  );

  const getContact = async ()  =>  {    
    setLoading(true)
    const { data } = await ContactApi.getPagedContactsAsync({
      fields: [ContactApi.Fields.PhoneNumbers, ContactApi.Fields.FirstName, ContactApi.Fields.LastName, ContactApi.Fields.Name],
      pageOffset: offset
    })
    
    if (data.length > 0 && data.length != contactList.length) {
      let c  =  contactList;
      setContactList(c.concat(data));
      setVisible(false)
    }
    setOffset(offset + 30);
    setLoading(false)
  }

  useEffect(() => {
    setVisible(true)
    ContactApi.requestPermissionsAsync().then((r => {
      if(r.status == 'granted') getContact()
    }))
  }, [navigation]);


  return (
    <View style={{ flex: 1 }}>
        {/* <View>
          <Input
            value={""}
            placeholder='Ara'
            accessoryRight={renderItemIcon}
          // onChangeText={nextValue => setValue(nextValue)}
          />
        </View> */}
        <Divider></Divider>
          <FlatList
            data={contactList}
            renderItem={(i) =>  i && renderItem(i)}
            keyExtractor={item => item.id}
            onEndReached={getContact}
            ListFooterComponent={footerIndicator}
            onEndReachedThreshold={0.5}
          />
          <View>
          <Button status='primary'>
             Tamam
          </Button>
        </View>
    </View>
  )
} 