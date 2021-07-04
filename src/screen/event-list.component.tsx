import React, {useState, useContext, useEffect} from 'react';
import {useFocusEffect} from '@react-navigation/native'
import { ListRenderItemInfo, View, StyleSheet, Alert, Dimensions, SafeAreaView} from 'react-native';
import { Button, Card, List, Text } from '@ui-kitten/components';
import { ImageOverlay } from '../components/image-overlay.component';
import { observeEvents, getInvitedEventId, getInvitedEvents, attendanceToEvent, rejectEventInvitation} from '../services/events'
import { EventModel } from 'src/model/event-model';
import { LoaderContext } from "../components/loader-context";
import { UserProfileContext } from '../components/profile-context';
import { LoadingCard } from '../components/skeleton-loaders';
import { showToastr } from "../services/toastr";
import LottieView from 'lottie-react-native';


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
    Alert.alert("Onay", "Davete katılmak üzeresiniz. Devam etmek istediğinize emin misiniz ?", [
      {
        text: "Hayır",
        onPress: () => null,
        style: "cancel"
      },
      { 
        text: "Tamam",
        onPress: () => { 
          setVisible(true);
          attendanceToEvent(eventId, profile).then(() => {
            setVisible(false);
            showToastr("Davete katıldınız", 'success');
          }).catch((err) => showToastr("Üzgünüm bir sorun oluştu.", 'error'))
      }}
    ]);
  }

  const rejectEvent = (eventId) => {
    Alert.alert("Onay", "Davete katılımını reddetmek istediğinize emin misiniz ? Katılmadığınız davetler bildirim olarak davet sahibine iletilmemektedir.", [
      {
        text: "Hayır",
        onPress: () => null,
        style: "cancel"
      },
      { 
        text: "Tamam",
        onPress: () => { 
          setVisible(true);
          rejectEventInvitation(eventId, profile.uid).then(() => {
            const event_ = invitedEvents.filter(q => q.uid != eventId)
            setInvitedEvents(event_)
            setVisible(false);
            showToastr("Davet reddedildi.", 'success');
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
      (async() => {
        const events = await getInvitedEvents(invitedEventsId);
        setInvitedEvents(events);
      })()
    }
    return () => {}
  }, [invitedEventsId])

  const OnPressEventOrganizationCard = (id): void => {
    navigation && navigation.navigate("EventDetail", { screen: "EventDetail", params: { uid: id} })
  }

  const onCreateEventButtonPress = (): void => {
    navigation && navigation.navigate('CreateEvent', {screen: 'CreateEvent', params: {start_scroll: true, event: null}});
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
      <Button style={styles.addEventPressable} onPress={onCreateEventButtonPress} status='primary'  size='medium'>
        YENİ DAVET OLUŞTUR
      </Button>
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
       <LottieView autoPlay={true} style={{height: 120,backgroundColor: '#fff'}}source={require('../assets/lottie/empty.json')}/>
        <Text style={{padding:20,  textAlign:'center'}} appearance='hint'  category='h5'>{props.message}</Text>
        {props.smallText && <Text category='p2' appearance='hint' style={{ padding:10, textAlign:'center'}}>{props.smallText}</Text>}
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
      {(!isAttendanceEvent(event.item.uid) && event.item.owner_user != profile.uid) && <View style={styles.itemReactionsContainer}>
        <Button
          style={styles.itemAddButton}
          appearance='ghost'
          onPress={() => rejectEvent(event.item.uid)}>
          Katılma
        </Button>
      </View>}

      {(!isAttendanceEvent(event.item.uid) && event.item.owner_user != profile.uid)  && <Button
        style={styles.itemAddButton}
        appearance='ghost'
        onPress={() => attendaceEvent(event.item.uid)}>
        Katıl
      </Button> }
      {
        event.item.owner_user == profile.uid && <Button
        style={styles.itemAddButton}
        appearance='ghost'
        onPress={() => onNavigateContacts(event.item)}>
        Davet Gönder
      </Button>
      }
    </View>
  );

  const renderItem = (info: ListRenderItemInfo<EventModel>): React.ReactElement => (
    !IsEmpty() && <Card onPress={() => OnPressEventOrganizationCard(info.item.uid)}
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
    <SafeAreaView style={styles.container}>

          {onload && <LoadingCard></LoadingCard>}
          {!onload &&     <View style={{flex:1, backgroundColor:'#fff'}}>
            
            {IsEmpty() && <EmptyMessage smallText={view == 'davetlerim' ? 'Hemen yeni bir davet oluşturabilirsiniz!' : 'Henüz bir katılımınız bulunmuyor. Yeni bir davet olduğunda size bildireceğiz.'} message={view == 'davetlerim' ? 'Henüz Davet Bulunmuyor.' : 'Henüz Katılım Bulunmuyor.'}></EmptyMessage>}
            
            { !IsEmpty()  && <List
                contentContainerStyle={styles.listContent}
                data={view == 'katilimlarim' ? invitedEvents : events}
                renderItem={renderItem}
              ></List>}
              {view == 'davetlerim' && <AddEventButton></AddEventButton>}
          </View>
          }
      </SafeAreaView>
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
    width: Dimensions.get('screen').width - 30,
   // width:45,
    height:35, 
    borderRadius:5, 
    justifyContent:'center',
    position:'absolute',
    bottom:10,
    //right:20,
    alignSelf:'center'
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
    flex:1,    
  },
  listContent: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    paddingBottom:45
    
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




