import React, {useEffect, useState, useRef} from 'react'
import {  View, StyleSheet, Image, TouchableOpacity, Dimensions, ScrollView} from 'react-native';
import * as ContactApi from 'expo-contacts';
import { Button, Divider, Icon, Text} from '@ui-kitten/components';
import {addInvitation, getInvitations, getEventGeoplace} from '../../services/events';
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
    [+] onSelect ContactItem ReRender list item
    [+] Send Invitation to selected contact items
    [+] Slow rendering when fast scrolling.! navite dönüştüğünde iyi görünüyor performans 
    [-] route.params güncellenmiyor !
    [-] Davet gönder işlemi events/{id}/invitation cloud function içinde dinlenebiliyor mu kontrol et.
        üye işlemi gerçekleştiğinde push notification yapılacak !  
 */
export const Contacts = ({ navigation, route }) => {

  const styles = StyleSheet.create({
    header: {
      top: 0,
      left: 0,
      right: 0,
      backgroundColor: '#ef5255',
      overflow: 'hidden',
      height: 170,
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
    invitedText: {
      backgroundColor:'#00b894',
      padding:4,
      borderRadius:4,
      fontSize:11,
      color:'#fff'
    }
  });

  /* Extended state for use rececylerlistview 
    selected: selected contact item id
    invitated: invitated phone in array
  */
  const [extendedState, setExtendedState] = useState({selected: {}, invitated:[] })
  const [contactList, setContacts] = useState([])

  // Recycler List View Provider & Layout
  const { width } = Dimensions.get("window");
  let _dataProvider = new DataProvider((r1, r2) => {  return r1 !== r2;});  
  const [dataProvider, setDataProvider] = useState(_dataProvider.cloneWithRows([{}]))
  let _layoutProvider = new LayoutProvider(index => 0, (type, dim) => {dim.width = width; dim.height = 80;});
  let scrollViewRef = useRef();  

  // Envelope Icon
  const SpecialInvitationBtnIcon = (props) => (
    <Icon {...props}  name='email-outline'  />
  )
  
  /* onSelect Contact Item */
  const onSelectContact = index => {
    let selectedItems = extendedState.selected;
    if (index in selectedItems) {
      delete selectedItems[index];
    } else {
      selectedItems[index] = true;
    }
    setExtendedState({...extendedState, selected: selectedItems})
  };

  /* Navigate open to regional invitation */
  const onNavigatePublicInvitation = (): void => {    
   
    (async () => {
      /* Davet oluştuğunda cloud function ile koordinat bilgisinden il/ilçe bilgisi firestore'a kayıt ediliyor bu işlem gerçekleşene kadar bir süre ilanın il ilçesi henüz tanımlanmamış oluyor bu nedenle aşağıdaki kontrol eklenmiştir. */
      const geoplace = await getEventGeoplace(route.params.event_id);
      if(!geoplace || !geoplace.province || !geoplace.district) {
        showToastr('Konum bilgisi bulunamadı', 'info');
        return;
      }

      navigation && navigation.navigate('InvitationPublic', {screen: 'InvitationPublic',  params: {event_id: route.params.event_id, geoplace: route.params.geoplace}});

    })()
    
  };

  /* Add Invitation  */
  const addInvitationFromContact = () => {
    const contacts = [];

    const selectedIdx = Object.keys(extendedState.selected);
    selectedIdx.forEach(i => contacts.push(contactList[Number(i)]));
    
    if(contacts.length == 0) return;
    
    addInvitation(route.params.event_id, contacts)
    .then(() => {
      navigation && navigation.navigate("EventDetail", { screen: "EventDetail", params: { uid: route.params.event_id} })
      showToastr("Davet isteğiniz iletildi.", "success");
    }).catch(e => {
      showToastr("Ups! Bir sorun oldu. Tekrar deneyin", "error");
    })
  }

  /* Contact Item PureComponent */
  class ContactItem extends React.PureComponent {

    onSelectContact = () => { this.props.onSelectContact(this.props.item.id) }
    
    constructor(args) {
        super(args);
    }
    
    render() {
        const selectedItems = this.props.extendedState.selected;
        const invitedItems = this.props.extendedState.invitated;
        const id = this.props.item.id;
        const gsm = this.props.item.phone && this.props.item.phone.replace(/\s/g,'').trim().slice(-10)
        const isSelected = (id in selectedItems) ? true : false;
        const isInvited = (invitedItems.findIndex(i => i == gsm) > -1) ? true : false;
        
        const RenderItemIcon = (props): React.ReactElement =>  {
          if(isSelected && !isInvited) {
            return (
              <Icon
                style={{width: 32, height: 32}}
                fill={'#00b894'}
                name='checkmark-outline'
                />
            )
          } 
          if(isInvited) {
            return (
              <Text style={styles.invitedText}>Davet İletildi</Text>
            )
          }
          return null
        }
        return (
          <View style={{paddingVertical: 5, backgroundColor:'white'}}>
          <TouchableOpacity disabled={isInvited} key={this.props.item.id} delayPressIn={0} onPress={this.onSelectContact}>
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
          <Divider></Divider>
        </View>
        );
    }
  }

  /* Contact Item Renderer */
  const rowRenderer = (type, item, index, extendedState)  => {
    return (
      <ContactItem item={item} index={index} extendedState={extendedState}  onSelectContact={onSelectContact}/>
      )
  }

  /* Get Async Contact in Device  */
  const getContacts = async ()  =>  {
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
      setContacts(arr);
    }
  }

  useEffect(() => {
    getInvitations(route.params.event_id).then(r => {
      const _invitedPhones = [];
      r.forEach(i => _invitedPhones.push(i.gsm));
      setExtendedState({...extendedState, invitated: _invitedPhones});        
    })
    ContactApi.requestPermissionsAsync().then((r => {  if(r.status == 'granted') getContacts() }))

  }, [route.params?.event_id]);
  
  return (

    <View style={{flex:1}}>

      <View style={[styles.header]}>
          <Image
            style={[styles.headerBackground]}
            source={require('../../assets/images/image-background.png')}
          />
          <Button status='primary' delayPressIn={0} accessoryLeft={SpecialInvitationBtnIcon} onPress={onNavigatePublicInvitation} style={{marginTop:105,  alignSelf:'center'}}>
            ÖZEL DAVETLİLER</Button>
      </View>

      <View style={[styles.topBar]}>
          <Text style={styles.title}>Rehberinize Davet Gönderin</Text>
          <Text style={styles.desc}>Rehberinizden seçim yaparak hemen davetiyenizie iletebilirsiniz.</Text> 
      </View>

      <ScrollView ref={scrollViewRef} contentContainerStyle={{flex:1, backgroundColor:'white'}} style={{flex: 1, paddingTop: 0}}>
          <RecyclerListView
                layoutProvider={_layoutProvider}
                dataProvider={dataProvider}
                rowRenderer={rowRenderer}
                extendedState={extendedState}
              />
      </ScrollView>
      
      <View>
        <Button status='primary' onPress={addInvitationFromContact}> DAVET GÖNDER</Button>   
      </View>
    
    </View>
  )  
}
