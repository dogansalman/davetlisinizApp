import React, { useContext, useEffect, useState, useRef } from 'react'
import { FlatList, View, StyleSheet, Animated, SafeAreaView, Text, Dimensions  } from 'react-native';
import * as ContactApi from 'expo-contacts';
import { BlurView } from 'expo-blur';
import { Button, Icon, ListItem, Spinner } from '@ui-kitten/components';

/* Docs
  https://docs.expo.io/versions/latest/sdk/contacts/
  
 */
export const Contacts = ({ navigation, route }): React.ReactElement => {

  
  const [contactList, setContactList] = useState([]);
  const [selectedContact, setSelectContact] = useState([]);
  const [loading, setLoading] = useState(true)
  

  const HEADER_MAX_HEIGHT = 240;
  const HEADER_MIN_HEIGHT = 84;
  const HEADER_SCROLL_DISTANCE = HEADER_MAX_HEIGHT - HEADER_MIN_HEIGHT;
  const scrollY = useRef(new Animated.Value(0)).current;

  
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
  const renderItemIcon = (item) => (
    isSelectedContact(item) ? <Icon
    style={{width: 32, height: 32}}
    fill={'#2ecc71'}
    name='checkmark-outline'
    /> : <Icon
        style={{width: 32, height: 32}}
        fill={'#666'}
        name='arrow-ios-forward-outline'
      /> 

  );

  const LoadingContacts = (): React.ReactElement => {

   return (
    <View style={{ flex:1,
            top:240,
            position:'absolute',
            zIndex:22,
            alignContent: 'center',
            backgroundColor: '#ffffff3b',
            width:  Dimensions.get("window").width,
            height:  Dimensions.get("window").height
          }}>
        <BlurView intensity={100} style={[StyleSheet.absoluteFill, styles.nonBlurredContent]}>
          <Text>Hello! I am bluring contents underneath</Text>
        </BlurView>

               {/* <Spinner style={{alignSelf:'center', alignItems:'center', alignContent:'center'}} status='primary'/> */}
        {/* <View style={{alignContent:'center', alignItems:'center', alignSelf:'center'}}>
          <Spinner style={{alignSelf:'center', alignItems:'center', alignContent:'center'}} status='primary'/>
        </View> */}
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
  const renderItem = ({ item }) => {
    return (
      (
        <ListItem onPress={() => selectContact(item) }
          title={`${item.name} ID: ${item.id}`}
          description={`${item.phoneNumbers && item.phoneNumbers[0].number} ${item.id}`}
          accessoryLeft={() => renderItemIcon(item)}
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
      backgroundColor: '#62d1bc',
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
      height: 50,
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
      marginTop:15
    },
    nonBlurredContent: {
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
  

  useEffect(() => {
    ContactApi.requestPermissionsAsync().then((r => {
      if(r.status == 'granted') getContact()
    }))
  }, [navigation]);

  return (
    <SafeAreaView style={styles.saveArea}>

      {loading && <LoadingContacts></LoadingContacts>}

      <Animated.ScrollView
          contentContainerStyle={{paddingTop: HEADER_MAX_HEIGHT - 32}}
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
              onEndReached={() => {setLoading(false);}}
            />
        </Animated.ScrollView>
        <View>
        <Button status='primary'>
          Tamam
        </Button>
      </View>
        <Animated.View
            style={[styles.header, {transform: [{translateY: headerTranslateY}]}]}>
            <Animated.Image
              style={[
                styles.headerBackground,
                {
                  opacity: imageOpacity,
                  transform: [{translateY: imageTranslateY}],
                },
              ]}
              source={require('../../assets/images/image-background.png')}
            />
          </Animated.View>
          <Animated.View
            style={[
              styles.topBar,
              {
                transform: [{scale: titleScale}, {translateY: titleTranslateY}],
              },
            ]}>
            <Text style={styles.title}>Rehberinize Davet Gönderin</Text>
            <Text style={styles.desc}>Lorem ipsum sit amet dolor set sit amet dolor ipsum a set lorem</Text>
          </Animated.View>
    </SafeAreaView>
  )
} 
