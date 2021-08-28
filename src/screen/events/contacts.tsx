import React, {useEffect, useState, useContext} from 'react'
import {  View, StyleSheet, TouchableOpacity, Dimensions, TextInput, SafeAreaView} from 'react-native';
import * as ContactApi from 'expo-contacts';
import { Button, Icon, Text} from '@ui-kitten/components';
import {addInvitation, getInvitations, getEventGeoplace} from '../../services/events';
import {LeftBackButton, RegisterIcon} from '../../components/icons';
import { showToastr } from "../../services/toastr";
import {LoadingList} from '../../components/skeleton-loaders';
import { RecyclerListView, DataProvider, LayoutProvider } from "recyclerlistview";
import { UserProfileContext } from '../../components/profile-context';
import { useFocusEffect } from '@react-navigation/native';
import ShowActionSheetButton from '../../components/actionsheet-button'
import { useActionSheet } from '@expo/react-native-action-sheet'
import LottieView from 'lottie-react-native';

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
    emptyView: {
      flex: 1,
      flexDirection: 'column',
      justifyContent: 'center',
      alignContent: 'center',
      alignItems: 'center',
      alignSelf: 'center',
      backgroundColor: '#fff'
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
    },
    searchInput: {
      backgroundColor: '#fff',
      height: 50,
      fontSize: 14,
      padding: 10,
      color: '#666',
      borderBottomWidth: 0.5,
      borderBottomColor: '#E3E3E3'
    },
    searchInputContainer: {
      height:50,
      flexDirection:'row', 
      borderBottomColor:'#E3E3E3', 
      borderBottomWidth:0.5, 
      justifyContent:'space-between'
      }
  });


  const EmptyMessage = (): React.ReactElement => {
    return (
      <View style={styles.emptyView}>
       <LottieView autoPlay={true} style={{height: 120,backgroundColor: '#fff'}}source={require('../../assets/lottie/empty.json')}/>
        <Text category='h4' appearance='hint' style={{alignSelf:'center'}}>Rehber kaydı bulunamadı.</Text>
        <Text appearance='hint' category='p2' style={{paddingTop:10}}>Rehberinizde kayıtlı kişi bulunmuyor.</Text>
      </View>
    )
}

  /* Extended state for use rececylerlistview 
    selected: selected contact item id
    invitated: invitated phone in array
  */
  const [extendedState, setExtendedState] = useState({selected: {}, invitated:[] })
  const [contactList, setContacts] = useState([])
  const [loading, setLoading] =  useState(true);
  const { profile } = useContext(UserProfileContext);
  const [searchTxt, setSearchTxt] =  useState('');
  const { showActionSheetWithOptions } = useActionSheet();
  
  // Recycler List View Provider & Layout
  const { width } = Dimensions.get("window");
  let _dataProvider = new DataProvider((r1, r2) => {  return r1 !== r2;});  
  const [dataProvider, setDataProvider] = useState(_dataProvider.cloneWithRows([]))
  let _layoutProvider = new LayoutProvider(index => 0, (type, dim) => {dim.width = width; dim.height = 80;});

  const onBackPress = () => {
    navigation.goBack();
  }
  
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
    
    selectedIdx.forEach(i => {
      let idx = contactList.findIndex(f => f.id == i)
      contacts.push(contactList[Number(idx)])
    });
    
    if(contacts.length == 0) return;
    
    addInvitation(route.params.event_id, contacts, profile.phone)
    .then(() => {
      setSearchTxt('')
      showToastr("Davet isteğiniz iletildi.", "success");
      fetchInvitedContacts();
      navigation && navigation.navigate("EventDetail", { screen: "EventDetail", params: { uid: route.params.event_id} })
     
    }).catch(e => {
      showToastr("Ups! Bir sorun oldu. Tekrar deneyin", "error");
    })
  }

  /* Contact Item PureComponent */
  class ContactItem extends React.PureComponent {

    onSelectContact = () => { 
      this.props.onSelectContact(this.props.item.id)
     }
    
    constructor(args) {
        super(args);
    }
    
    render() {
        const selectedItems = this.props.extendedState.selected;
        const invitedItems = this.props.extendedState.invitated;
        const id = this.props.item.id;
        
        
        const gsm = this.props.item.phone && convertValidPhoneFormat(this.props.item.phone)
        const isSelected = (id in selectedItems) ? true : false;
        const isInvited = (invitedItems.findIndex(i => i == gsm) > -1) ? true : false;
        
        const RenderItemIcon = (props): React.ReactElement =>  {
          if(isSelected && !isInvited) {
            return (
              <Icon style={{width: 32, height: 32}} fill={'#00b894'} name='checkmark-outline'/>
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
        </View>
        );
    }
  }

  /* Contact Item Renderer */
  const rowRenderer = (type, item, index, extendedState)  => {
    
    return (
      (item && dataProvider.getSize() > 0) && <ContactItem item={item} index={index} extendedState={extendedState}  onSelectContact={onSelectContact}/>
      )
  }

  /* Convert turkish chars  */
  const trToEnChars = (str) => {
    if(!str || str == undefined) return "";
    return str.replace('Ğ','g')
        .replace('Ü','u')
        .replace('Ş','s')
        .replace('I','i')
        .replace('İ','i')
        .replace('Ö','o')
        .replace('Ç','c')
        .replace('ğ','g')
 		    .replace('ü','u')
        .replace('ş','s')
        .replace('ı','i')
        .replace('ö','o')
        .replace('ç','c');
  };


  const fetchInvitedContacts = () => {
      /* get invitations when changed route param */
      getInvitations(route.params.event_id).then(r => {
        const _invitedPhones = [];
        r.forEach(i => _invitedPhones.push(i.gsm));
        setExtendedState({...extendedState, invitated: _invitedPhones});        
      })
  }

  /* onSearch value changed */
  const searchContacts = value => {
    /* search and filter contact item */
    let filteredContacts = contactList.filter(contact  => {
      let contactLowercase = trToEnChars(contact.name).toLowerCase()
      let searchTermLowercase = trToEnChars(value).toLowerCase();
      return contactLowercase.indexOf(searchTermLowercase) > -1;

    });

    setDataProvider(_dataProvider.cloneWithRows(filteredContacts.length > 0 ? filteredContacts: []))
  };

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
       arr.sort((a, b) => String(a.name).localeCompare(String(b.name)))

      setDataProvider(_dataProvider.cloneWithRows(arr))
      setContacts(arr);
    }

    setLoading(false);
  }

  /* Format phone number 5340000000 */
  const convertValidPhoneFormat = (phone) => {
    return phone.replace(/[^0-9&]/g,'').trim().slice(-10)
  }
  /* On choose image  */
  const onChooseFilter = async (selectedIndex) => {

    /* Filter invited  conctacts */
    if(selectedIndex == 0) {
      const filteredContact = contactList.filter(f => {
        return (extendedState.invitated.find(i => i == convertValidPhoneFormat(f.phone))) ? true : false;
      })
      setDataProvider(_dataProvider.cloneWithRows(filteredContact))
    }
    /* Filter not invited conctacts */
    if(selectedIndex == 1) {
      const filteredContact = contactList.filter(f => {
        return (extendedState.invitated.find(i => i == convertValidPhoneFormat(f.phone))) ? false : true;
      })
      setDataProvider(_dataProvider.cloneWithRows(filteredContact))
    }
    
    if(selectedIndex == 2) {
      /* Remove filter */
      setDataProvider(_dataProvider.cloneWithRows(contactList))
    }
  }

  const FilterButton = (): React.ReactElement => {
    return (
      <View style={{ backgroundColor: 'transparent', position: 'absolute', right:20, bottom: 100, alignSelf: 'center' }}>
        <ShowActionSheetButton
          withIcons={false}
          btnIcon='funnel'
          optionList={['Davet Gönderdiklerim', 'Davet Gönderilmeyenler', 'Tümü', 'İptal']}
          cancelButtonIndex={3}
          onSelection={(index) => onChooseFilter(index)}
          showActionSheetWithOptions={showActionSheetWithOptions}
        />
      </View>
    );
  }


  useEffect(() => {
    /* get invitations when changed route param */
    fetchInvitedContacts()
    ContactApi.requestPermissionsAsync().then((r => {  if(r.status == 'granted') getContacts() }))
  }, [route.params]);
  
  useFocusEffect(
    /* set null searchtext on focused screen */
    React.useCallback(() => {
      setSearchTxt('');
      setExtendedState({...extendedState, selected: {}});  
      return () => {};
    }, [])
  );
  useEffect(() => {
    if(!searchTxt && (contactList && contactList.length > 0)) {
      setDataProvider(_dataProvider.cloneWithRows(contactList));
    }
    return () => {}
  }, [searchTxt])

  return (
    <SafeAreaView style={{flex:1}}>
      <View style={{flex:1, backgroundColor:'#fff'}}>
      <View style={styles.searchInputContainer}>
        <View>
          <Button appearance='ghost' status='basic' style={{borderRadius:0}} onPress={onBackPress} accessoryLeft={LeftBackButton}></Button>   
        </View>
        <View style={{flex:1}}>
          <TextInput
              placeholder="Arama"
              placeholderTextColor="#666"
              value={searchTxt}
              style={styles.searchInput}
              onChangeText={value => {
                setSearchTxt(value)
                searchContacts(value)
              }}
            />
        </View>
  
        <View style={{margin:0, padding:0, backgroundColor:'#fff'}}>
          <Button onPress={onNavigatePublicInvitation} delayPressIn={0} appearance='ghost' status='basic' style={{borderRadius:0}} accessoryLeft={RegisterIcon}></Button>   
        </View>
      </View>

        { loading && <View style={{height:200}}>
          <LoadingList></LoadingList>
        </View>}
        {!loading && contactList.length == 0 && <EmptyMessage></EmptyMessage>}
        
        {(contactList.length > 0 && dataProvider.getSize() > 0) && <RecyclerListView
          layoutProvider={_layoutProvider}
          dataProvider={dataProvider}
          rowRenderer={rowRenderer}
          extendedState={extendedState}  />}
      </View>

      <View>
        <Button status='primary' style={{borderRadius:0}} onPress={addInvitationFromContact}> DAVET GÖNDER</Button>   
      </View>
      <FilterButton></FilterButton>
    </SafeAreaView>
    
    
  )  
}
