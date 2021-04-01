import React from 'react';
import {View, StyleSheet, Image} from 'react-native';
import {List, Avatar, Text} from '@ui-kitten/components';

export const EventAttendances = (props) => {

  const renderAttendaceItem = (info): React.ReactElement => (
    <View style={styles.friendItem}>
      <Avatar    source={info.item.photo ? {uri: info.item.photo}: require('../../../assets/images/profile-photo.jpg')}/>
      <Text
        style={styles.friendName}
        category='c2'>
        {info.item.name}
      </Text>
    </View>
  );

  const emptyAttendace = (): React.ReactElement => (
    <View style={styles.emptyView}>
      <Text appearance='hint' style={{paddingTop:10}} category='p2'>Henüz bir katılımcı bulunmuyor. </Text>
    </View>
  
  )

  return ( 
    <List contentContainerStyle={styles.friendsList}  showsHorizontalScrollIndicator={false} horizontal={true} data={props.attendances} renderItem={renderAttendaceItem} ListEmptyComponent={emptyAttendace} />  
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eaeaea',
  },
  friendsList: {
    marginHorizontal: 10,
  },
  friendItem: {
    alignItems: 'center',
    marginHorizontal: 10,
  },
  friendName: {
    marginTop: 8,
  },
  emptyView: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  }

});

export default EventAttendances