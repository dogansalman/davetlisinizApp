import React, {useEffect, useState, useRef, useContext } from 'react'
import { FlatList, View, StyleSheet, Animated, SafeAreaView, Dimensions} from 'react-native';
import * as ContactApi from 'expo-contacts';
import { Button, Icon, ListItem, Text, Spinner} from '@ui-kitten/components';
import ContentLoader, { Rect, Circle } from 'react-content-loader/native';
import {addInvitation, observeInvitation} from '../../services/events';
import { showToastr } from "../../services/toastr";
/* Docs
  https://docs.expo.io/versions/latest/sdk/contacts/
  
 */
export const Contacts = ({ navigation, route }): React.ReactElement => {

  
  const [contactList, setContactList] = useState([]);
  const [invitations, setInvitations] = useState([])
  const [selectedContact, setSelectContact] = useState([]);
  const [loading, setLoading] = useState(true)
  const HEADER_MAX_HEIGHT = 240;
  const HEADER_MIN_HEIGHT = 84;
  const HEADER_SCROLL_DISTANCE = HEADER_MAX_HEIGHT - HEADER_MIN_HEIGHT;
  const scrollY = useRef(new Animated.Value(0)).current;

  

  const SkeletonLoader = (props): React.ReactElement => {
    return (
      <ContentLoader speed={1} style={{justifyContent:'flex-start'}} viewBox="0 0 450 465" height={450} width={Dimensions.get('screen').width} {...props}>
  
      <Circle cx="20" cy="8" r="8" />
      <Rect x="35" y="0" rx="5" ry="5" width={(Dimensions.get('screen').width - 60)} height="20" />
      
      <Circle cx="20" cy="70" r="8" />
      <Rect x="35" y="60" rx="5" ry="5" width={(Dimensions.get('screen').width - 60)} height="20" />
      
      <Circle cx="20" cy="127" r="8" />
      <Rect x="35" y="120" rx="5" ry="5" width={(Dimensions.get('screen').width - 60)} height="20" />

      <Circle cx="20" cy="184" r="8" />
      <Rect x="35" y="177" rx="5" ry="5" width={(Dimensions.get('screen').width - 60)} height="20" />

      <Circle cx="20" cy="241" r="8" />
      <Rect x="35" y="234" rx="5" ry="5" width={(Dimensions.get('screen').width - 60)} height="20" />

      <Circle cx="20" cy="298" r="8" />
      <Rect x="35" y="291" rx="5" ry="5" width={(Dimensions.get('screen').width - 60)} height="20" />

      <Circle cx="20" cy="355" r="8" />
      <Rect x="35" y="348" rx="5" ry="5" width={(Dimensions.get('screen').width - 60)} height="20" />

      <Circle cx="20" cy="412" r="8" />
      <Rect x="35" y="405" rx="5" ry="5" width={(Dimensions.get('screen').width - 60)} height="20" />

      <Circle cx="20" cy="469" r="8" />
      <Rect x="35" y="462" rx="5" ry="5" width={(Dimensions.get('screen').width - 60)} height="20" />

    </ContentLoader>
   )
  }
  
  const headerTranslateY = scrollY.interpolate({
    inputRange: [0, HEADER_SCROLL_DISTANCE],
    outputRange: [0, -HEADER_SCROLL_DISTANCE],
    extrapolate: 'clamp',
  });
  const imageOpacity = scrollY.interpolate({
    inputRange: [0, HEADER_SCROLL_DISTANCE / 2, HEADER_SCROLL_DISTANCE],
    outputRange: [1, 1, 0],
    extrapolate: 'clamp',
  });
  const imageTranslateY = scrollY.interpolate({
    inputRange: [0, HEADER_SCROLL_DISTANCE],
    outputRange: [0, 100],
    extrapolate: 'clamp',
  });
  const titleScale = scrollY.interpolate({
    inputRange: [0, HEADER_SCROLL_DISTANCE / 2, HEADER_SCROLL_DISTANCE],
    outputRange: [1, 1, 0.9],
    extrapolate: 'clamp',
  });
  const titleTranslateY = scrollY.interpolate({
    inputRange: [0, HEADER_SCROLL_DISTANCE / 2, HEADER_SCROLL_DISTANCE],
    outputRange: [0, 0, -8],
    extrapolate: 'clamp',
  });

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

  
  const renderItemIcon = (item) =>  {
    if(isSendedInvitation(item.phoneNumbers[0].number)) {
      return (
        <Button size='tiny'>Davet Edildi</Button>
      )
    } 
    if(isSelectedContact(item)) {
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

  const LoadingContacts = (): React.ReactElement => {

   return (
    <View style={{ flex:1,
            top:240,
            position:'absolute',
            zIndex:22,
            alignItems: 'flex-start',
            alignSelf: 'flex-start',
            justifyContent: 'flex-start',
            alignContent: 'flex-start',
            backgroundColor: '#ffffff',
            width: Dimensions.get("screen").width,
            height: Dimensions.get("screen").height - 240
          }}>
          <SkeletonLoader></SkeletonLoader>
      </View>
    )
  };

  const isSelectedContact = (item) => {
    return selectedContact.filter(o => {
        return o.id === item.id;
      }).length > 0
        ? true
        : false;
  }

  const isSendedInvitation = (gsm) => {
    return invitations.filter(o => {
        return o.gsm === gsm.replace(/\s/g,'').trim().slice(-10);
      }).length > 0
        ? true
        : false;
  }

  const renderItem = ({ item }) => {
    return (
      (
        <ListItem disabled={isSendedInvitation(item.phoneNumbers[0].number)} onPress={() => selectContact(item) }
          title={`${item.name}`}
          description={`${item.phoneNumbers && item.phoneNumbers[0].number}`}
          accessoryLeft={() => <Icon style={{width: 32, height: 32}} fill={'#666'} name='person'/> }
          accessoryRight={() => renderItemIcon(item)}
        />
      )
    )
  };

  const getContact = async ()  =>  {    
    if(contactList.length > 0 ) return;
    const { data } = await ContactApi.getPagedContactsAsync({
      fields: [ContactApi.Fields.PhoneNumbers, ContactApi.Fields.FirstName, ContactApi.Fields.LastName, ContactApi.Fields.Name]})

    if (data.length > 0 && data.length != contactList.length) {      
      let c  =  contactList;
      setContactList(c.concat(data.filter(f => f.phoneNumbers)));
    }
  }
  
  const addInvitationFromContact = () => {   
    navigation && navigation.navigate("EventDetail", { screen: "EventDetail", params: { uid: route.params.event_id} })
    addInvitation(route.params.event_id, selectedContact)
    .then(() => {
      showToastr("Davet isteğiniz iletildi.", "success");
    }).catch(e => {
      showToastr("Ups! Bir sorun oldu. Tekrar deneyin", "error");
    })
  }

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
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      backgroundColor: '#ef5255',
      overflow: 'hidden',
      height: HEADER_MAX_HEIGHT,
    },
    headerBackground: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      width: null,
      height: HEADER_MAX_HEIGHT,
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
  

  useEffect(() => {
   
    observeInvitation(route.params.event_id).onSnapshot(snapshot => {
      const invl = [];
      snapshot.docs.forEach(i =>  {
        invl.push(i.data())
      });
      setInvitations(invl);
      console.log(invl)
    });
    //observeInvitation
    
    
    ContactApi.requestPermissionsAsync().then((r => {
      if(r.status == 'granted') getContact()
    }))
  }, [navigation]);

  return (
    <SafeAreaView style={styles.saveArea}>

      {loading && <LoadingContacts></LoadingContacts>}

      <Animated.ScrollView
          contentContainerStyle={{paddingTop: HEADER_MAX_HEIGHT}}
          scrollEventThrottle={16}
          onScroll={Animated.event(
            [{nativeEvent: {contentOffset: {y: scrollY}}}],
            {useNativeDriver: true},
          )}>
            <FlatList
              onMomentumScrollEnd={() => console.log("scroll end")}
              data={contactList}
              renderItem={(i) =>  i && renderItem(i)}
              keyExtractor={item => item.id}
              onEndReached={() => {
                setLoading(false);
              }}
            />
        </Animated.ScrollView>
        <View>
          <Button status='primary' onPress={addInvitationFromContact}>TAMAM</Button>
        </View>
        <Animated.View
            style={[styles.header, {transform: [{translateY: headerTranslateY}]}]}>
            <Animated.Image
              style={[styles.headerBackground,{opacity: imageOpacity,transform: [{translateY: imageTranslateY}]}]}
              source={require('../../assets/images/image-background.png')}
            />
            { !loading && <Button status='primary' accessoryLeft={InfinityIcon} style={{marginTop:HEADER_MIN_HEIGHT + 20,  alignSelf:'center'}}>ÖZEL DAVETLİLER</Button> }
          </Animated.View>
          
          <Animated.View
          
            style={[styles.topBar,{transform: [{scale: titleScale}, {translateY: titleTranslateY}]}]}>
              
             { !loading && <Text style={styles.title}>Rehberinize Davet Gönderin</Text>}
             { loading && <Spinner style={{alignSelf:'center', alignItems:'center', alignContent:'center'}} status='primary'/> } 
             { !loading &&  <Text style={styles.desc}>Rehberinizden seçim yaparak hemen davetiyenizie iletebilirsiniz.</Text> }
             
           
          </Animated.View>
    </SafeAreaView>
  )
} 
