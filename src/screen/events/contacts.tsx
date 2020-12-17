import React, { useContext, useEffect, useState } from 'react'
import { ListRenderItemInfo, FlatList, View, StyleSheet, ScrollView, ActivityIndicator} from 'react-native';
import * as ContactApi from 'expo-contacts';
import { Avatar, Button, Text, Icon, ListItem, List, Divider, Input } from '@ui-kitten/components';
import { LoaderContext } from '../../components/loader-context';

/* Docs
  https://docs.expo.io/versions/latest/sdk/contacts/
 */
export const Contacts = ({ navigation, route }): React.ReactElement => {

  const { setVisible } = useContext(LoaderContext);
  const [contactList, setContactList] = useState([]);
  const [offset, setOffset] = useState(0)
  const [loading, setLoading] = useState(false)

  const renderItemAccessory = (props) => (
    <Button size='tiny'>FOLLOW</Button>
  );

  const renderItemIcon = (props) => (
    <Icon {...props} name='person' />
  );

  const getMoreContacts = (count) => {
    console.log("load step end")
    setLoading(true);
    setOffset(count + 30);
    console.log(offset);
    //getContactAsync()
    

  }

  const footerIndicator = () => {
    return loading ? (
      <View
        style={{
          padding: 10,
        }}>
        <ActivityIndicator animating size="large" />
      </View>
    ) : null
  };

  const renderItem = ({ item, index }) => (
    <ListItem
      title={`${item.name} ${index + 1}`}
      description={`${item.phoneNumbers && item.phoneNumbers[0].number} ${index + 1}`}
      accessoryLeft={renderItemIcon}
      accessoryRight={renderItemAccessory}
    />
  );

  const getContactAsync = async () => {
    console.log("GET CONTACT")
    const { data } = await ContactApi.getContactsAsync({
      fields: [ContactApi.Fields.PhoneNumbers, ContactApi.Fields.FirstName, ContactApi.Fields.LastName, ContactApi.Fields.Name],
      pageSize: 30,
      pageOffset: offset
    });
    let c = contactList;
    
    setContactList(c.concat(data));
    console.log(contactList);
  }
  /* TODO  */
  useEffect(() => {
    
    (async () => {
      setVisible(true)  
      const { status } = await ContactApi.requestPermissionsAsync();
      if (status === 'granted') {
        getContactAsync()
      }
    })().then(() => {
      setVisible(false)
    });
  }, []);

  return (

    <View style={{ flex: 1 }}>
        <View>
          <Input
            value={""}
            placeholder='Ara'
            accessoryRight={renderItemIcon}
          // onChangeText={nextValue => setValue(nextValue)}
          />
        </View>

      <ScrollView>
         <FlatList
          data={contactList}
          renderItem={(i) => renderItem(i)}
          keyExtractor={item => item.id.toString()}
          onEndReached={getMoreContacts}
          ListFooterComponent={footerIndicator}
          onEndReachedThreshold={0.5}
        />

    
        {/* <List
          data={contactList}
          renderItem={(i) => renderItem(i)}
          extraData={null} >
        </List> */}
      </ScrollView>
      <View>
          <Button status='primary'>
            TAMAM
          </Button>
        </View>
    </View>

  )
} 