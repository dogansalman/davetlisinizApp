import React, {useEffect, useState, useRef, useContext } from 'react'
import { FlatList, View, StyleSheet, Animated, SafeAreaView, TouchableOpacity, Dimensions} from 'react-native';
import * as ContactApi from 'expo-contacts';


import { Button, Icon, Text} from '@ui-kitten/components';
import {addInvitation, observeInvitation} from '../../services/events';
import { showToastr } from "../../services/toastr";

import { RecyclerListView, DataProvider, LayoutProvider } from "recyclerlistview";

/* Docs
  https://docs.expo.io/versions/latest/sdk/contacts/

  Daha performanslı flatlist alternatifi kullanılacak
  https://snack.expo.io/@ethantran2/flipkart-reactessentials-recyclerlistview-example


 */
export const Contacts = ({ navigation, route }): React.ReactElement => {

  const [contactList, setContactList] = useState([]);
  const [invitations, setInvitations] = useState([])
  const [selectedContact, setSelectContact] = useState([]);
  const [loading, setLoading] = useState(true)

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

  // class ContactListItem extends React.PureComponent {
  //   render() {
  //     return (
  //         <View style={{paddingVertical: 5, backgroundColor:'white'}}>
  //           <TouchableOpacity key={this.props.item.key} onPress={() => selectContact(this.props.item) }>
  //             <View style={{ backgroundColor: 'white', padding:10, flexDirection:'row',}}>
  //               <View style={{alignContent:'center', alignItems:'center', alignSelf:'center'}}>
  //                 <Icon style={{width: 32, height: 32}} fill={'#666'} name='person'/>
  //               </View>
  //               <View style={{flexDirection: 'column'}}>
  //                   <Text>{this.props.item.name}</Text>
  //                   <Text>{this.props.item.phoneNumbers && this.props.item.phoneNumbers[0].number}</Text>
  //                 </View>
  //               <View style={{marginLeft: 'auto'}}>
  //                 <RenderItemIcon item={this.props.item}></RenderItemIcon>
  //               </View>
  //             </View>
  //           </TouchableOpacity>
  //         </View>
  //     )
  //   }
  // }

  const RenderItemIcon = (props): React.ReactElement =>  {
    if(isSendedInvitation(props.item.phone)) {
      return (
         <Button size='tiny'>Davet Edildi</Button>
      )
    }
    if(isSelectedContact(props.item)) {
      return (
        <Icon
          style={{width: 32, height: 32}}
          fill={'#00b894'}
          name='checkmark-outline'
          />
      )
    }
    return null
  }

  const InfinityIcon = (props) => (
    <Icon
    {...props}
    name='email-outline'
  />
  )

  const isSelectedContact = (item) => {
    return selectedContact.filter(o => {
        return o.id === item.id;
      }).length > 0
        ? true
        : false;
  }

  const isSendedInvitation = (gsm) => {
    if(!gsm) return;
    return invitations.filter(o => {
        return o.gsm === gsm.replace(/\s/g,'').trim().slice(-10);
      }).length > 0
        ? true
        : false;
  }

  // const _renderItem = ({item}) => (
  //   <ContactListItem item={item}
  //   />
  // );

  // const getContact = async ()  =>  {
  //   if(contactList.length > 0 ) return;
  //   const { data } = await ContactApi.getPagedContactsAsync({
  //     fields: [ContactApi.Fields.PhoneNumbers, ContactApi.Fields.FirstName, ContactApi.Fields.LastName, ContactApi.Fields.Name],
  //     // pageOffset: offset
  //   })

  //   if (data.length > 0 && data.length != contactList.length) {
  //     let c  =  contactList;
  //     setContactList(c.concat(data.filter(f => f.phoneNumbers)));
  //   }
  // }

  // const addInvitationFromContact = () => {
  //   navigation && navigation.navigate("EventDetail", { screen: "EventDetail", params: { uid: route.params.event_id} })
  //   addInvitation(route.params.event_id, selectedContact)
  //   .then(() => {
  //     showToastr("Davet isteğiniz iletildi.", "success");
  //   }).catch(e => {
  //     showToastr("Ups! Bir sorun oldu. Tekrar deneyin", "error");
  //   })
  // }

  const styles = StyleSheet.create({
    saveArea: {
      flex: 1,
      backgroundColor: '#eff3fb',
    },
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      shadowColor: '#402583',
      backgroundColor: '#ffffff',
      shadowOffset: {
        width: 0,
        height: 0,
      },
      shadowOpacity: 0.1,
      shadowRadius: 6,
      elevation: 1,
      borderRadius: 10,
      marginHorizontal: 12,
      marginTop: 12,
      paddingHorizontal: 16,
      paddingVertical: 12,
    },
    header: {
      top: 0,
      left: 0,
      right: 0,
      backgroundColor: '#ef5255',
      overflow: 'hidden',
      height: 240,
    },
    headerBackground: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      width: null,
      height: 240,
      resizeMode: 'cover',
    },
    topBar: {
      marginTop: 40,
      height: 40,
      alignItems: 'center',
      justifyContent: 'center',
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
    },
    title: {
      color: 'white',
      fontSize: 20,
    },
    desc: {
      color: 'white',
      fontSize: 14,
      marginTop:0,
      padding:5
    },
    nonBlurredContent: {
      alignItems: 'center',
      justifyContent: 'center',
    },
  });

  ///////////////////////////////////////
  const [items, setItems] = useState([{}])
  let _dataProvider = new DataProvider((r1, r2) => {
      return r1 !== r2;
  });

  const [dataProvider, setDataProvider] = useState(_dataProvider.cloneWithRows([{}]))

  
  let _layoutProvider = new LayoutProvider(
    index => ViewTypes.FULL,
    (type, dim) => {
        switch (type) {
            case ViewTypes.FULL:
                dim.width = width;
                dim.height = 70;
                break;
            default:
                dim.width = 0;
                dim.height = 0;
        }
    }
  );



  const _getContact = async ()  =>  {
    // if(contactList.length > 0 ) return;

    const { data } = await ContactApi.getPagedContactsAsync({
      fields: [ContactApi.Fields.PhoneNumbers, ContactApi.Fields.FirstName, ContactApi.Fields.LastName, ContactApi.Fields.Name],
    })

    if (data.length > 0) {
      let arr = [];
      const _items = data.filter(f => f.phoneNumbers);
      _items.forEach((f, idx) => arr.push({id: idx, name: f.name, phone: f.phoneNumbers && f.phoneNumbers[0].number, sended: false, selected: false}))
      setItems(arr)
      setDataProvider(_dataProvider.cloneWithRows(arr))
    }
  }


  const ViewTypes = {FULL: 0};
  let { width } = Dimensions.get("window");

  class Item extends React.PureComponent {
      constructor(args) {
          super(args);
      }
      render() {
          return (
            <View style={{paddingVertical: 5, backgroundColor:'white'}}>
            <TouchableOpacity key={this.props.item.id} onPress={() =>  alert('select') }>
              <View style={{ backgroundColor: 'white', padding:10, flexDirection:'row',}}>
                <View style={{alignContent:'center', alignItems:'center', alignSelf:'center'}}>
                  <Icon style={{width: 32, height: 32}} fill={'#666'} name='person'/>
                </View>
                <View style={{flexDirection: 'column'}}>
                    <Text>{this.props.item.name}</Text>
                    <Text>{this.props.item.phone}</Text>
                  </View>
                <View style={{marginLeft: 'auto'}}>
                  <RenderItemIcon item={this.props.item}></RenderItemIcon>
                </View>
              </View>
            </TouchableOpacity>
          </View>
          );
      }
  }

  const  _rowRenderer = (type, item) => {
    console.log(item, "ON RENDER ITEM")
      switch (type) {
          case ViewTypes.FULL:
              return (
                  <Item item={item}
                    onRemove={(uuid) => {
                    alert("test")
                    }}
                  />
              );
          default:
              return null;
      }
  }

  useEffect(() => {
    observeInvitation(route.params.event_id).onSnapshot(snapshot => {
      const invl = [];
      snapshot.docs.forEach(i =>  {
        invl.push(i.data())
      });
      setInvitations(invl);
    });

    ContactApi.requestPermissionsAsync().then((r => {
      if(r.status == 'granted') _getContact()
    }))
  }, [navigation]);

  return (
    <SafeAreaView style={styles.saveArea}>
      <View style={[styles.header]}>
          <Animated.Image
            style={[styles.headerBackground]}
            source={require('../../assets/images/image-background.png')}
          />
          <Button status='primary' accessoryLeft={InfinityIcon} style={{marginTop:84 + 20,  alignSelf:'center'}}>ÖZEL DAVETLİLER</Button>
      </View>

         
      <View style={[styles.topBar]}>
          <Text style={styles.title}>Rehberinize Davet Gönderin</Text>
          <Text style={styles.desc}>Rehberinizden seçim yaparak hemen davetiyenizie iletebilirsiniz.</Text> 
      </View>

      <View style={{flex: 1, paddingTop: 50}}>
          {items && <RecyclerListView
            style={{flex: 1}}
            layoutProvider={_layoutProvider}
            dataProvider={dataProvider}
            rowRenderer={_rowRenderer}
          />} 
      </View>
    </SafeAreaView>
  )
}
