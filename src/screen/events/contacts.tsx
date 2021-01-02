import React, {useEffect, useState } from 'react'
import {  View, StyleSheet, Animated, SafeAreaView, TouchableOpacity, Dimensions, LayoutAnimation} from 'react-native';
import * as ContactApi from 'expo-contacts';
import { Button, Icon, Text} from '@ui-kitten/components';
import {addInvitation, getInvitations} from '../../services/events';
import { showToastr } from "../../services/toastr";

import { RecyclerListView, DataProvider, LayoutProvider } from "recyclerlistview";

/* Docs
  https://docs.expo.io/versions/latest/sdk/contacts/
  Daha performanslı flatlist alternatifi kullanılacak
  https://snack.expo.io/@ethantran2/flipkart-reactessentials-recyclerlistview-example
  https://github.com/Insomaniacgamer/React-Native-recyclerlistview-demo
  // SELECTED
  https://snack.expo.io/@arunreddy10/rlv-extendedstate-demo
 */

 /* TODO 
    [-] onSelect ContactItem ReRender list item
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
    const [extendedState, setExtendedState] = useState({selected: {}, invitated:{} })

  // Recycler List View Provider & Layout
  const { width } = Dimensions.get("window");
  let _dataProvider = new DataProvider((r1, r2) => {  return r1 !== r2;});  
  const [dataProvider, setDataProvider] = useState(_dataProvider.cloneWithRows([{}]))
  let _layoutProvider = new LayoutProvider(index => 0, (type, dim) => {dim.width = width; dim.height = 80;});
  

  const onSelectContact = index => {
    let selectedItems = extendedState.selected;
    if (index in selectedItems) {
      delete selectedItems[index];
    } else {
      selectedItems[index] = true;
    }
    setExtendedState({selected: selectedItems, invitated: invitations})
  };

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

    onPress = () => {
      this.props.onSelectContact(this.props.item.id);
    }

 


    
    constructor(args) {
        super(args);
    }
    
    render() {
     
        const selectedItems = this.props.extendedState.selected;
        const invitedItems = this.props.extendedState.invitated;
      

        const id = this.props.item.id;
        console.log(this.props.item)
       // const gsm = this.props.item.phone.replace(/\s/g,'').trim().slice(-10)
        //const gsm = this.props.item.phoneNumbers[0].replace(/\s/g,'').trim().slice(-10)
        const isSelected = (id in selectedItems) ? true : false; 

        // const isSended = () => {
        //   if(!gsm) return;
        //   return invitedItems.filter(o => {
        //       return o.gsm === gsm.replace(/\s/g,'').trim().slice(-10);
        //     }).length > 0
        //       ? true
        //       : false;        
        // }

        const RenderItemIcon = (props): React.ReactElement =>  {
          if(isSelected) {
            return (
              <Icon
                style={{width: 32, height: 32}}
                fill={'#00b894'}
                name='checkmark-outline'
                />
            )
          } else {
            // isSended() ? <Button size='tiny'>Davet Edildi</Button> : null
          }
          return null
        }

        return (
          <View style={{paddingVertical: 5, backgroundColor:'white'}}>
          <TouchableOpacity key={this.props.item.id} onPress={() => this.onPress()}>
            <View style={{ backgroundColor: 'white', padding:10, flexDirection:'row',}}>
              <View style={{alignContent:'center', alignItems:'center', alignSelf:'center'}}>
                <Icon style={{width: 32, height: 32}} fill={'#666'} name='person'/>
              </View>
              <View style={{flexDirection: 'column'}}>
                  <Text>{this.props.item.name}</Text>
                  <Text>{this.props.item.phone}</Text>
                </View>
              <View style={{marginLeft: 'auto'}}>
                <RenderItemIcon></RenderItemIcon>
              </View>
            </View>
          </TouchableOpacity>
        </View>
        );
    }
  }

  const  _rowRenderer = (type, item, index, extendedState)  => {
    return (
      <ContactItem item={item} index={index} extendedState={extendedState}  onSelectContact={onSelectContact}/>
      )
  }



  const SpecialInvitationBtnIcon = (props) => (
    <Icon {...props}  name='email-outline'  />
  )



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
    getInvitations(route.params.event_id).then(r => {
      setInvitations(r)
      setExtendedState({...extendedState, invitated: invitations});
    })

    ContactApi.requestPermissionsAsync().then((r => {
      if(r.status == 'granted') _getContact()
    }))
  }, []);

  return (
    <View style={{flex:1, backgroundColor:'white'}}>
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
              extendedState={extendedState}
            />
      </View>
    </View>
  )  
}
