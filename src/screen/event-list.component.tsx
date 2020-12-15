import React, {useState, useContext} from 'react';
import {PlusOutLineIcon} from '../components/icons';
import {useFocusEffect} from '@react-navigation/native'
import { ListRenderItemInfo, View, StyleSheet} from 'react-native';
import { Button, Card, List, Text, Divider } from '@ui-kitten/components';
import { ImageOverlay } from '../components/image-overlay.component';
import { PlusIcon, ShareIcon } from '../components/icons';
import { ScrollView } from 'react-native-gesture-handler';
import { observeEvents } from '../services/events'
import { EventModel } from 'src/model/event-model';
import {LoaderContext} from "../components/loader-context";
import {UserProfileContext} from '../components/profile-context';


export const EventList = ({ navigation, route }): React.ReactElement => {
  /* Spinner global context */
  const {visible, setVisible} = useContext(LoaderContext)
  const {profile} = useContext(UserProfileContext);


  /* Set events state  */
  const [events, setEvents] = useState([]);  
  
  const [viewedEvents, setViewEvents] = useState([]);  
  
  /* Set current focused scrollview */
  const [view, setView] = useState(null);
  
  useFocusEffect(
    
    React.useCallback(() => {
      // Set focused screen in scrollview
      setView(route.name);
      return () => {
      };
    }, []))
  
  React.useEffect(() => {
    // Listening events for auth user.
    observeEvents().onSnapshot(snapshot => {
      // create events and set state
      const collection = [];
      snapshot.docs.forEach(_evnts =>  {
        collection.push(_evnts.data())
        setEvents(collection)
      }); 
      
      setVisible(false)
    });
    setVisible(false)
  }, []);

  const OnPressEventOrganizationCard = (): void => {
    navigation && navigation.navigate("EventDetail");
  }
  const onCreateEventButtonPress = (): void => {
    navigation && navigation.navigate('CreateEvent', {screen: 'CreateEvent', params: {start_scroll: true}});
  }

  const IsEmpty = () => {
    if(view == "davetlerim") {
      return events.filter(i => i.owner_user == profile.uid).length == 0
    } 
    if(view == "katilimlarim") {
      return events.filter(i => i.owner_user == "").length == 0
    } 
  }

  const AddEventButton = (): React.ReactElement  => {
    return (
      <View style={{
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'center',
      }}>
        <Button accessoryLeft={PlusOutLineIcon}  onPress={onCreateEventButtonPress} size='giant'  appearance='outline' status='primary'>
        DAVET OLUŞTUR
      </Button>
      </View>
    );
  }
  const EmptyMessage = (): React.ReactElement => {
    return (
      <View style={{
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'flex-start',
        backgroundColor: 'White'
      }}>
        
      <Text>Bir Katılımınız Bulunamadı.</Text>
      </View>
      
    )
  }
  
  

  const renderItemHeader = (event: ListRenderItemInfo<EventModel>): React.ReactElement => (
    <ImageOverlay
      style={styles.itemHeader}
      source={event.item.cover ?  {uri: event.item.cover} : null}>
      <Text
        style={styles.itemTitle}
        category='h4'
        status='control'>
        {event.item.getShortTitle() + "..."}
      </Text>
    </ImageOverlay>
  );

  const renderItemFooter = (): React.ReactElement => (
    <View style={styles.itemFooter}>
      <View style={styles.itemReactionsContainer}>
        <Button
          style={styles.iconButton}
          appearance='ghost'
          status='basic'
          accessoryRight={ShareIcon}/>
      </View>
      <Button
        style={styles.itemAddButton}
        appearance='ghost'
        accessoryRight={PlusIcon}>
        Davet Gönder
      </Button>
    </View>
  );

  const renderItem = (info: ListRenderItemInfo<EventModel>): React.ReactElement => (
    
    !IsEmpty() && <Card onPress={OnPressEventOrganizationCard}
          style={styles.item}
          header={() => renderItemHeader(info)}
          footer={renderItemFooter}>
      <Text
        style={styles.itemDescription}
        category='s1'>
        {info.item.getShortDesc()}
      </Text>
    </Card>
  );

  return (    
    
    <View style={styles.container}>
      <ScrollView contentContainerStyle={IsEmpty() ? styles.scrollViewCentered : styles.container}>
        <Divider></Divider>
        <View style={{flex:1, backgroundColor:'#fff'}}>
        {(IsEmpty() && view == "davetlerim") && <AddEventButton></AddEventButton>}
        {(view == "davetlerim" && !IsEmpty()) && <List
          contentContainerStyle={styles.listContent}
          data={events.filter(i => i.owner_user == profile.uid)}
          renderItem={renderItem}
        ></List> }
         
        </View>
        <View style={{flex:1, backgroundColor:'#fff'}}>
        {(IsEmpty() && view == "katilimlarim") && <EmptyMessage></EmptyMessage>}

        {!IsEmpty() &&  <List 
          contentContainerStyle={styles.listContent}
          data={events.filter(i => i.owner_user == "")}
          renderItem={renderItem}
        ></List> }
      
        </View>

       
      
      
      
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({

  scrollViewCentered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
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




