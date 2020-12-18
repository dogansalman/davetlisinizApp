import React, { useContext, useEffect, useState } from 'react'
import { FlatList, View, StyleSheet} from 'react-native';
import * as ContactApi from 'expo-contacts';
import {AssetCheckBoxIcon} from '../../components/icons';
import { Button, Text, Icon, ListItem,  Divider, Input, Spinner  } from '@ui-kitten/components';
import { LoaderContext } from '../../components/loader-context';

/* Docs
  https://docs.expo.io/versions/latest/sdk/contacts/
 */
export const Contacts = ({ navigation, route }): React.ReactElement => {

  const { setVisible } = useContext(LoaderContext);
  const [contactList, setContactList] = useState([]);
  const [offset, setOffset] = useState(30)
  const [loading, setLoading] = useState(false)
  

  const selectContact = (contact) => {
    const toggleChecked = contact.selected ? false : true;
    let newContactList = contactList.map(el => (
      el.id=== contact.id ? {...el, selected: toggleChecked} : el
    ));
    setContactList(newContactList)
    console.log(toggleChecked)
  }
  const renderItemIcon = (item) => (
    <Icon
    style={{width: 32, height: 32}}
    fill={item.selected ? '#2ecc71' : '#bdc3c7'}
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

  const renderItem = ({ item }) => (
    <ListItem onPress={() => selectContact(item) }
      title={`${item.name} ID: ${item.id}`}
      description={`${item.phoneNumbers && item.phoneNumbers[0].number} ${item.id}`}
      accessoryLeft={() => renderItemIcon(item)}
    />
  );

  const getContact = async ()  =>  {
    /* TODO Contact listesini load ederken contactList array yeniden değer atanıyor buda selected olanlarin seçiminin iptal olmasına neden oluyor
       
    */
    setOffset(offset + 30);
    setLoading(true)
    const { data } = await ContactApi.getPagedContactsAsync({
      fields: [ContactApi.Fields.PhoneNumbers, ContactApi.Fields.FirstName, ContactApi.Fields.LastName, ContactApi.Fields.Name],
      pageSize: offset,
    })
    console.log(data);
    if (data.length > 0 && data.length != contactList.length) {
      setContactList(data);
      setVisible(false)
    }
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
            renderItem={(i) => renderItem(i)}
            keyExtractor={item => item.id.toString()}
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