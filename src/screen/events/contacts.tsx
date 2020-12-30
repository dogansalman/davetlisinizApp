import React, {useEffect, useState } from 'react'
import {  View, StyleSheet, Animated, SafeAreaView, TouchableOpacity, Dimensions} from 'react-native';
import * as ContactApi from 'expo-contacts';
import { Button, Icon, Text} from '@ui-kitten/components';
import {addInvitation, observeInvitation} from '../../services/events';
import { showToastr } from "../../services/toastr";

import { RecyclerListView, DataProvider, LayoutProvider } from "recyclerlistview";

/* Docs
  https://docs.expo.io/versions/latest/sdk/contacts/
  Daha performanslı flatlist alternatifi kullanılacak
  https://snack.expo.io/@ethantran2/flipkart-reactessentials-recyclerlistview-example
  https://github.com/Insomaniacgamer/React-Native-recyclerlistview-demo
 */

 /* TODO 
    [-] onSelect ContactItem
    [-] Send Invitation to selected contact items
    [-] Slow rendering when fast scrolling.!
 */
export const Contacts = ({ navigation, route }): React.ReactElement => {

  const styles = StyleSheet.create({
    saveArea: {
      flex: 1,
      backgroundColor: '#eff3fb',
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
  });

  const [invitations, setInvitations] = useState([])
  const [selectedContact, setSelectContact] = useState([]);
  
  // Recycler List View Provider & Layout
  const { width } = Dimensions.get("window");
  let _dataProvider = new DataProvider((r1, r2) => {  return r1 !== r2;});  
  const [dataProvider, setDataProvider] = useState(_dataProvider.cloneWithRows([{}]))
  let _layoutProvider = new LayoutProvider(index => 0, (type, dim) => {dim.width = width; dim.height = 70;});
  
  // const selectContact = (contact) => {
  //   let _selectedContact = selectedContact;
  //   let isItemSelected =
  //     _selectedContact.filter(item => {
  //       return item.id.includes(contact.id);
  //     }).length > 0
  //       ? true
  //       : false;

  //   if (isItemSelected) {
  //     const index = _selectedContact.findIndex(
  //       obj => obj.id === contact.id
  //     );
  //     _selectedContact.splice(index, 1);
  //   } else {
  //     _selectedContact.push(contact);
  //   }
  //   setSelectContact(_selectedContact);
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

  class ContactItem extends React.PureComponent {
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
    return (
      <ContactItem item={item}
        onRemove={(uuid) => {
        alert("test")
        }}
      />)
  }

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

  const SpecialInvitationBtnIcon = (props) => (
    <Icon {...props}  name='email-outline'  />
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

  const _getContact = async ()  =>  {
    const { data } = await ContactApi.getPagedContactsAsync({
      fields: [ContactApi.Fields.PhoneNumbers, ContactApi.Fields.FirstName, ContactApi.Fields.LastName, ContactApi.Fields.Name],
    })
    
    if (data.length > 0) {
      let arr = [];
      const _items = data.filter(f => f.phoneNumbers);
      _items.forEach((f, idx) => arr.push({
        id: idx, 
        name: f.name,
        phone: f.phoneNumbers && f.phoneNumbers[0].number,
        sended: false, 
        selected: false,
      }))
      setDataProvider(_dataProvider.cloneWithRows(arr))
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
          <Button status='primary' accessoryLeft={SpecialInvitationBtnIcon} style={{marginTop:105,  alignSelf:'center'}}>
            ÖZEL DAVETLİLER</Button>
      </View>

         
      <View style={[styles.topBar]}>
          <Text style={styles.title}>Rehberinize Davet Gönderin</Text>
          <Text style={styles.desc}>Rehberinizden seçim yaparak hemen davetiyenizie iletebilirsiniz.</Text> 
      </View>

      <View style={{flex: 1, paddingTop: 0,flexGrow: 1, alignContent: "flex-start", justifyContent: "flex-start"}}>
        <RecyclerListView
              layoutProvider={_layoutProvider}
              dataProvider={dataProvider}
              rowRenderer={_rowRenderer}
            />
      </View>

    </SafeAreaView>
  )  
}
