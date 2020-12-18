import React, { useContext, useEffect, useState } from 'react'
import { ListRenderItemInfo, FlatList, View, StyleSheet, SafeAreaView , ActivityIndicator} from 'react-native';
import * as ContactApi from 'expo-contacts';
import { Button, Text, Icon, ListItem,  Divider, Input } from '@ui-kitten/components';
import { LoaderContext } from '../../components/loader-context';

/* Docs
  https://docs.expo.io/versions/latest/sdk/contacts/
 */
export const Contacts = ({ navigation, route }): React.ReactElement => {

  const { setVisible } = useContext(LoaderContext);
  const [contactList, setContactList] = useState([]);
  const [offset, setOffset] = useState(30)
  const [loading, setLoading] = useState(false)

  const renderItemAccessory = (props) => (
    <Button size='tiny'>Ekle</Button>
  );

  const renderItemIcon = (props) => (
    <Icon {...props} name='person' />
  );

  const footerIndicator = () => {
    return loading ? (
      <View
        style={{
          padding: 10,
        }}>
          <Text style={{textAlign:'center', alignSelf:'center'}}>Yükleniyor...</Text>
      </View>
    ) : null
  };

  const renderItem = ({ item, index }) => (
    <ListItem
      title={`${item.name} ID: ${item.id}`}
      description={`${item.phoneNumbers && item.phoneNumbers[0].number} ${item.id}`}
      accessoryLeft={renderItemIcon}
      accessoryRight={renderItemAccessory}
    />
  );

  const getContact = async ()  =>  {
    setOffset(offset + 30);
    setLoading(true)
    const { data } = await ContactApi.getPagedContactsAsync({
      fields: [ContactApi.Fields.PhoneNumbers, ContactApi.Fields.FirstName, ContactApi.Fields.LastName, ContactApi.Fields.Name],
      pageSize: offset,
      //pageOffset: offset
    })

    if (data.length > 0) {
      setContactList(data);
      setVisible(false)
    }
  }

  useEffect(() => {
    console.log("RUN USE EFFECT")
    setVisible(true)
    ContactApi.requestPermissionsAsync().then((r => {
      if(r.status == 'granted') {
        getContact()
      }
    }))
  }, [navigation]);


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
            TAMAM
          </Button>
        </View>
    </View>
  )
} 