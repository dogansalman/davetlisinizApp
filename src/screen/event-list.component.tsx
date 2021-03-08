import React, {useState, useContext, useEffect} from 'react';
import {PlusOutLineIcon} from '../components/icons';
import {useFocusEffect} from '@react-navigation/native'
import { ListRenderItemInfo, View, StyleSheet, Alert, Pressable, Image} from 'react-native';
import { Button, Card, List, Text, Divider } from '@ui-kitten/components';
import { ImageOverlay } from '../components/image-overlay.component';
import { PlusIcon, ShareIcon } from '../components/icons';
import { observeEvents, getInvitedEventId, observeInvitedEvents, attendanceToEvent} from '../services/events'
import { EventModel } from 'src/model/event-model';
import { LoaderContext } from "../components/loader-context";
import { UserProfileContext } from '../components/profile-context';
import { LoadingCard } from '../components/skeleton-loaders';
import { showToastr } from "../services/toastr";

export const EventList = ({ navigation, route }): React.ReactElement => {
  /* Spinner global context */
  const {setVisible} = useContext(LoaderContext)
  /* Skeleton loader state  */
  const [onload, setLoad] = useState(true)
  // Current user profile
  const {profile} = useContext(UserProfileContext);
  /* Set events state  */
  const [events, setEvents] = useState([]);
  /* Set invited events */
  const [invitedEvents, setInvitedEvents] = useState([]);
  // Invited event id list
  const [invitedEventsId, setInvitedEventsId] = useState([])
  // Attendanced event id list
  const [attendancedEventId, setAttendancedEventId] = useState([])
  /* Set current focused scrollview */
  const [view, setView] = useState(null);
  

  const attendaceEvent = (eventId) => {
    Alert.alert("Onay", "Davete katılmak üzeresiniz ?", [
      {
        text: "Hayır",
        onPress: () => null,
        style: "cancel"
      },
      { 
        text: "Tamam",
        onPress: () => { 
          setVisible(true);
          attendanceToEvent(eventId).then(() => {
            setVisible(false);
            showToastr("Davete katıldınız", 'success');
          }).catch((err) => showToastr("Üzgünüm bir sorun oluştu.", 'error'))
      }}
    ]);
  }

  useFocusEffect(
    
    React.useCallback(() => {
      // Set focused screen in scrollview
      setView(route.name);
      return () => {
      };
    }, []))
  
  useEffect(() => {
    // Listening invited events
    getInvitedEventId().onSnapshot(r => {
      const invitedEventId = [];
      const attendancedEvents = [];
      r.docs.forEach(r => {
        // Add attendance invited event id
        if(r.data().attendance) attendancedEvents.push(r.id); 
        // add invited event id 
        invitedEventId.push(r.id)
      });
      // set id state
      setInvitedEventsId(invitedEventId);
      setAttendancedEventId(attendancedEvents);
    })

    // Listening events for auth user.
    observeEvents().onSnapshot(snapshot => {
      // create events and set state
      const collection = [];
      snapshot.docs.forEach(_evnts =>  {
        collection.push(_evnts.data())
      }); 
      setEvents(collection);
      setLoad(false)
      setVisible(false)
    });

    setVisible(false)
  }, [navigation]);

  /* Listening invited event id */
  useEffect(() => {
    if(invitedEventsId && invitedEventsId.length > 0) {
      observeInvitedEvents(invitedEventsId).onSnapshot(e => {
        const collection = []
        e.docs.forEach(m => { collection.push(m.data())})        
        setInvitedEvents(collection);
      })
    }
    return () => {}
  }, [invitedEventsId])

  const OnPressEventOrganizationCard = (id): void => {
    setVisible(true)
    navigation && navigation.navigate("EventDetail", { screen: "EventDetail", params: { uid: id} })
  }

  const onCreateEventButtonPress = (): void => {
    navigation && navigation.navigate('CreateEvent', {screen: 'CreateEvent', params: {start_scroll: true}});
  }

  const IsEmpty = () => {
    if(view == "davetlerim") {
      return events.filter(i => i.owner_user == profile.uid).length == 0
    } 
    if(view == "katilimlarim") {
      return invitedEvents.length == 0;
    } 
  }

  
  const AddEventButton = (): React.ReactElement  => {
    return (
      <View style={styles.addEventView}>
        <Pressable 
        style={({ pressed }) => [ {backgroundColor: pressed  ? '#FC6F70'  : '#EE5253'}, styles.addEventPressable]}
        onPress={onCreateEventButtonPress}>
          <Text style={{alignSelf:'center'}}> 
            <PlusOutLineIcon fill={'#fff'} width={40} height={40}></PlusOutLineIcon>
          </Text>
        </Pressable>
      </View>
    );
  }

  const isAttendanceEvent = (eventId) => {
    return attendancedEventId.includes(eventId);
  }

  /* Return Profile Image Src */
  const coverPhoto = (cover) => {
    if(cover && cover) {
      return {uri: cover}
    }
    return require('../assets/images/default.png');
  }

  const EmptyMessage = (props): React.ReactElement => {
    return (
      <View style={styles.emptyContainer}>
        <Image style={{width:175, height:150}} source={require('../assets/images/empty.png')}></Image>
        <Text style={{marginTop:25}} appearance='hint'  category='h5'>{props.message}</Text>
        {props.smallText && <Text category='p2' appearance='hint' style={{marginTop:10}}>{props.smallText}</Text>}
      </View>
    )
  }
  
  const onNavigateContacts = (eventDetail): void => {
    navigation && navigation.navigate('Contacts', {screen: 'Contacts',  params: {event_id: eventDetail.uid, geoplace: eventDetail.geoplace}});
  };

  const renderItemHeader = (event: ListRenderItemInfo<EventModel>): React.ReactElement => (
    <ImageOverlay
      resizeMode={event.item.cover_thumbnail ? 'cover': 'center'}
      style={[
        styles.itemHeader,
        {overlayColor: event.item.cover_thumbnail ? 'rgba(0, 0, 0, 0.45)': 'rgba(0, 0, 0, 0.20)'},
      ]}
      source={coverPhoto(event.item.cover_thumbnail)}>
      <Text
        style={styles.itemTitle}
        category='h4'
        status='control'>
        {event.item.getShortTitle() + "..."}
      </Text>
    </ImageOverlay>
  );

  const renderItemFooter = (event: ListRenderItemInfo<EventModel>): React.ReactElement => (
    <View style={styles.itemFooter}>
      <View style={styles.itemReactionsContainer}>
        <Button
          style={styles.iconButton}
          appearance='ghost'
          status='basic'
          accessoryRight={ShareIcon}/>
      </View>

      {(!isAttendanceEvent(event.item.uid) && event.item.owner_user != profile.uid)  && <Button
        style={styles.itemAddButton}
        appearance='ghost'
        onPress={() => attendaceEvent(event.item.uid)}
        accessoryRight={PlusIcon}>
        Katıl
      </Button> }
      {
        event.item.owner_user == profile.uid && <Button
        style={styles.itemAddButton}
        appearance='ghost'
        onPress={() => onNavigateContacts(event.item)}
        accessoryRight={PlusIcon}>
        Davet Gönder
      </Button>
      }
    </View>
  );

  const renderItem = (info: ListRenderItemInfo<EventModel>): React.ReactElement => (
    !IsEmpty() && <Card delayPressIn={0} onPress={() => OnPressEventOrganizationCard(info.item.uid)}
          style={styles.item}
          header={() => renderItemHeader(info)}
          footer={() => renderItemFooter(info)}>
      <Text
        style={styles.itemDescription}
        category='s1'>
        {info.item.getShortDesc()}
      </Text>
    </Card>
  );

  return (    
    <View style={styles.container}>
        <Divider></Divider>
          {onload && <LoadingCard></LoadingCard>}
          {!onload &&     <View style={{flex:1, backgroundColor:'#fff'}}>
            
            {IsEmpty() && <EmptyMessage smallText={view == 'davetlerim' ? 'Hemen yeni bir davet oluşturabilirsiniz!' : ''} message={view == 'davetlerim' ? 'DAVET BULUNMUYOR.' : 'Katılım Bulunmuyor.'}></EmptyMessage>}
            
            {(IsEmpty() && view == "davetlerim") && <AddEventButton></AddEventButton>}
            {/* {(IsEmpty() && view == "katilimlarim") && <EmptyMessage></EmptyMessage>} */}

            { !IsEmpty()  && <List
                contentContainerStyle={styles.listContent}
                data={view == 'katilimlarim' ? invitedEvents : events}
                renderItem={renderItem}
              ></List>}
          </View>
          }
      
      </View>
  );
};

const styles = StyleSheet.create({
  emptyContainer: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: '#fff'
  },
  addEventView: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'flex-end',
    alignSelf: 'flex-end',
    marginRight:20,
    marginBottom:20,
  },
  addEventPressable: {
    width:60, 
    height:60, 
    borderRadius:60, 
    justifyContent:'center'
  },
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
    left: 12,
    right: 12,
    fontSize:22,
    bottom: 12,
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




