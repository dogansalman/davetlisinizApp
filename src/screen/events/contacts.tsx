import React, {useContext, useEffect, useState} from 'react'
import { ListRenderItemInfo, View, StyleSheet, ScrollView} from 'react-native';
import * as ContactApi from 'expo-contacts';
import { Avatar, Button, Text, ListItem, List, Divider } from '@ui-kitten/components';
import {LoaderContext} from '../../components/loader-context';

/* Docs
  https://docs.expo.io/versions/latest/sdk/contacts/
 */
export const Contacts = ({navigation, route}): React.ReactElement => {

  const {setVisible} = useContext(LoaderContext);
  const [contactList, setContactList] = useState([]);

  const styles = StyleSheet.create({

    addButton: {
      marginHorizontal: 16,
      marginVertical: 24,
    },
    titleHeader: {
      textAlignVertical: 'center',
      textAlign: 'center',
      margin: 20
    },
    container: {
      backgroundColor: 'white',
      flex:1
    },
    listContent: {
      paddingHorizontal: 16,
      paddingVertical: 8,
    },
    item: {
      marginVertical: 8,
    },
  
    itemHeader: {
      minHeight: 220,
    },
    itemTitle: {
      position: 'absolute',
      left: 24,
      bottom: 24,
    },
    itemDescription: {
      marginHorizontal: -8,
    },
    itemFooter: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    itemReactionsContainer: {
      flexDirection: 'row',
    },
    itemAddButton: {
      flexDirection: 'row-reverse',
      paddingHorizontal: 0,
    },
    iconButton: {
      paddingHorizontal: 0,
    }
  });

  const avatarImage = (info) => (
    <Avatar source={require('../../assets/images/profile-photo.jpg')} />
  );

  /* Render Contact Item  */
  const renderItem = (info: ListRenderItemInfo<any>) => {
    return(
      <ListItem
      title={info.item.name}
      description={info.item.phoneNumbers && info.item.phoneNumbers[0].number}
      accessoryLeft={() => avatarImage(info.item)}
      onPress={() => {}}
    />
    )
  }

  /* TODO  */
  useEffect(() => {

    (async () => {
      
      const { status } = await ContactApi.requestPermissionsAsync();
      if (status === 'granted') {
        setVisible(true)
        const { data } = await ContactApi.getContactsAsync({
          fields: [ContactApi.Fields.PhoneNumbers, ContactApi.Fields.FirstName, ContactApi.Fields.LastName, ContactApi.Fields.Name],
        });

        if (data.length > 0) {
          setContactList(data);
          setVisible(false)
        }
      }
    })();
  }, []);

  return (
    <ScrollView>
      <View>
        <Text category='h6'>Rehberim</Text>
        <Text category='p2'>Davet göndermek istediğiniz numarayı seçin.</Text>
 
      </View>
      <Divider></Divider>
      <View>
        <List
          data={contactList}
          renderItem={(i) => renderItem(i)}
          extraData={null} >
        </List>
      </View>
  </ScrollView>
  )
} 