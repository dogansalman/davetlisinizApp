import React, {useContext, useEffect, useState} from 'react'
import {View, Image, StyleSheet, SafeAreaView, FlatList} from 'react-native';
import {LoaderContext} from '../../components/loader-context'
import {getPublicUser} from '../../services/events';
import { Icon, ListItem, Text, Divider } from '@ui-kitten/components';
import { Avatar } from '@ui-kitten/components';

export const InvitationPublic = ({navigation, route}): React.ReactElement => {
  const {setVisible} = useContext(LoaderContext);
  const [geoplace, setGeoplace] = useState(null);
  const [publicUsers, setPublicUsers] = useState([]);
  const [eventId, setEventId] = useState(0);

  const EmptyMessage = (): React.ReactElement => {
    return (
      <View style={styles.emptyView}>
        <Image source={require('../../assets/images/no-message.png')} style={{width: 150,height: 150}}/>
        <Text category='h4' style={{alignSelf:'center'}}>Bildirim Bulunamadı. </Text>
        <Text appearance='hint' style={{paddingTop:10}}>Bir bildirim aldığınızda burada görüntüleyebilirsiniz.</Text>
      </View>
    )
  }

  // const renderItemIcon = (id) => {
  //   const isSelected = selectedNotification.find(f => f == id); 
  //   return (
  //       !isSelected ? <Icon style={{width: 32, height: 32}} fill={'#ee5253'} name='bell-outline'/> : <Icon style={{width: 32, height: 32}} fill={'#ee5253'} name='checkmark-circle-2-outline'/>   
  //   )
  // }


  const AvatarIcon = (props): React.ReactElement => {
    return (
      <View>
          <Avatar style={styles.avatar} size='giant' source={userPhoto(props.item)}/>
          <Icon  style={[styles.editButton, {width: 16, height: 16}]} fill={'#fff'} name='checkmark-outline'/>
      </View>            
    )
  }

  const renderItem = ({ item }) => {
    return (
        <ListItem
            key={item.id}
            title={`${item.fullname}`}
            description={`${geoplace.province} / ${geoplace.district}`}
            delayPressIn={0}
            //onPress={() => onSelect(item.id)}
            accessoryLeft={() => <AvatarIcon item={item}></AvatarIcon> }
            //accessoryRight={() => renderTimeSince(item)}
        />
    )
  }

  const userPhoto = (item) => {
    console.log(item)
    if(item && item.photo) {
      return {uri: item.photo}
    }
    return require('../../assets/images/profile-photo.jpg');
  }

  useEffect(() => {
     // set address and eventId from route params
     setEventId(route.params.event_id)
     setGeoplace(route.params.geoplace)
     
     getPublicUser(route.params.geoplace.province, route.params.geoplace.district)
     .then(r => {
       
      const usrs = r.docs.map(f => {return Object.assign(f.data(), {id: f.id})})
      setPublicUsers(usrs);
     });
    return () => {};
  },[route.params?.event_id, route.params?.geoplace])
 
  return (
    <SafeAreaView style={styles.container}>
        {/* {!publicUsers || publicUsers.length == 0 && <EmptyMessage></EmptyMessage>}  */}

        <FlatList
                data={publicUsers}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                ListEmptyComponent={EmptyMessage}
            />
    </SafeAreaView>
  )
  
}

const styles = StyleSheet.create({
  emptyView: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: '#fff'
  },
  container: {
    flex:1,
    backgroundColor: '#fff',
    paddingTop:50
  },
  avatar: {
    alignSelf: 'center',
    margin:8,
  },
  editButton: {
    position: 'absolute',
    alignSelf: 'flex-end',
    bottom: 10,
    right:5,
    backgroundColor:'#27ae60',
    borderRadius:10
  },
})