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
import LoaderContext from "../components/loader-context";

export const EventList = ({ navigation, route }): React.ReactElement => {
  /* Spinner global context */
  const context = useContext(LoaderContext)
  /* Set events state  */
  const [events, setEvents] = useState([]);  

  
  useFocusEffect(
    React.useCallback(() => {
      console.log('Screen was focused:' + route);
      context.setVisible({visible: false})
      return () => {
        console.log('Screen was unfocused:' + route);
      };
    }, []))
  
  React.useEffect(() => {
    context.setVisible({visible: true})
    // Listening events for auth user.
    observeEvents().onSnapshot(snapshot => {
      context.setVisible({visible: true})
      // create events and set state
      const collection = [];
      snapshot.docs.forEach(_evnts =>  {
        collection.push(_evnts.data())
        setEvents(collection)
      });
      context.setVisible({visible: false})
    });
  }, []);


  const OnPressEventOrganizationCard = (): void => {
    navigation && navigation.navigate("EventDetail");
  }
  const onCreateEventButtonPress = (): void => {
    navigation && navigation.navigate('CreateEvent', {screen: 'CreateEvent', params: {start_scroll: true}});
  }


  /* TODO 
    Lottie 2 effect eklenecek. expo maalesef henüz lottie 3 desteklemiyor ancak after effect ile 
    bodymovin eklentisi ile lottie3 json lottie2 ye çevrilebiliyor bunun için after effect indir.
  */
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
     <Card onPress={OnPressEventOrganizationCard}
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
      <ScrollView contentContainerStyle={events.length == 0 ? styles.scrollViewCentered : null}>
        <Divider></Divider>
        { events.length > 0  ? <List
          contentContainerStyle={styles.listContent}
          data={events}
          renderItem={renderItem}
        ></List> : <AddEventButton></AddEventButton> }
        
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




