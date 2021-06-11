import React, {useContext, useEffect, useState} from 'react'
import {View, StyleSheet, FlatList, Alert, SafeAreaView} from 'react-native';
import { LoaderContext } from '../../components/loader-context'
import { getPublicUser } from '../../services/events';
import { Icon, ListItem, Text} from '@ui-kitten/components';
import { Avatar } from '@ui-kitten/components';
import { LoadingList } from '../../components/skeleton-loaders';
import { useFocusEffect } from '@react-navigation/native';
import { showToastr } from "../../services/toastr";
import { addInvitation, getInvitations } from '../../services/events';
import LottieView from 'lottie-react-native';
import { UserProfileContext } from '../../components/profile-context';
import {ScreenHeader} from '../../components/screen-header'     


export const InvitationPublic = (props) => {
  const {setVisible} = useContext(LoaderContext);
  const [geoplace, setGeoplace] = useState(null);
  const [publicUsers, setPublicUsers] = useState([]);
  const [eventId, setEventId] = useState(0);
  const [extendedState, setExtendedState] = useState([])
  const [refresh, setRefrest] = useState(false)
  const [loadEnd, setLoadEnd] = useState(false)
  const { profile } = useContext(UserProfileContext);


  const InviteUser = (item) => {
    Alert.alert("Onay", "Davet göndermek istediğinize emin misiniz ?", [
      {
        text: "Hayır",
        onPress: () => null,
        style: "cancel"
      }, {  
           text: "Tamam", onPress: () => { 
            setVisible(true)
            /* get user current gsm */
            const invitedUser = [{
              name: item.fullname,
              phone: item.phone
            }]
            addInvitation(eventId, invitedUser, profile.phone)
            .then(() => {
              // add invited list
              const _invitedPhones = extendedState;
              _invitedPhones.push(item.phone)
              setExtendedState(_invitedPhones);   
              setRefrest(true)  
              setVisible(false)
              showToastr("Davet isteğiniz iletildi.", "success");
            }).catch(e => {
              showToastr("Bir sorun oldu. Tekrar deneyin", "error");
              setVisible(false)
            })
            
            }
      }]);
  }
  
   const EmptyMessage = (props): React.ReactElement => {
    return (
      <View style={styles.emptyContainer}>
       <LottieView autoPlay={true} style={{height: 120,backgroundColor: '#fff'}}source={require('../../assets/lottie/empty.json')}/>
        <Text style={{padding:20,  textAlign:'center'}} appearance='hint'  category='h5'>Özel katılımcı bulunamadı.</Text>
        <Text category='p2' appearance='hint' style={{ padding:10, textAlign:'center'}}>
          {geoplace?.province} / {geoplace?.district} bölgesinde kayıtlı özel katılımcı kaydı bulunamadı. 
        </Text>
      </View>
    )
  }

  const alreadInvited = (phone) => {
    return extendedState.find(f => f == phone)
  }

  const renderItemIcon = (phone) => {
    return (
      alreadInvited(phone) ? <Text style={styles.invitedText} category='s2'> Davet Edildi</Text> : null
    )
  }


  const AvatarIcon = (props): React.ReactElement => {
    return (
      <View>
          <Avatar style={styles.avatar} size='giant' source={userPhoto(props.item)}/>
          <Icon  style={[styles.editButton, {width: 16, height: 16}]} fill={'#fff'} name='checkmark-outline'/>
      </View>            
    )
  }

  const renderItem = ({ item }) => {
    const invited = alreadInvited(item.phone) ? true : false
    return (
   
        <ListItem
              key={item.id}
              title={`${item.fullname}`}
              description={`${geoplace.province} / ${geoplace.district}`}
              delayPressIn={0}
              disabled={invited}
              onPress={() => InviteUser(item)}
              accessoryLeft={() => <AvatarIcon item={item}></AvatarIcon> }
              accessoryRight={() =>  renderItemIcon(item.phone) }
          />
      
  
    )
  }

  const HeaderTop = (): React.ReactElement => {
    return (
        <View style={[styles.topBar]}>
          <Text style={{padding:5,  textAlign:'center'}} appearance='hint'  category='h5'>{geoplace?.province} / {geoplace?.district}</Text>
          <Text category='p2' appearance='hint' style={{ padding:10, textAlign:'center'}}>Davetin gerçekleşeceği konumda tüm davetlere katılabilen özel kullanıcılara davet gönderebilirsiniz. </Text>
        </View>
    )
  }
 
  const userPhoto = (item) => {
    if(item && item.photo) {
      return {uri: item.photo}
    }
    return require('../../assets/images/profile-photo.jpg');
  }

  useFocusEffect(
    React.useCallback(() => {
        const unsubscribe =  (async () => {
            if(props.route.params.event_id) {
              getInvitations(props.route.params.event_id).then(r => {
                const _invitedPhones = [];
                r.forEach(i => _invitedPhones.push(i.gsm));
                setExtendedState(_invitedPhones);
              })

              setEventId(props.route.params.event_id)
              setGeoplace(props.route.params.geoplace)
              const data = await getPublicUser(props.route.params.geoplace.province, props.route.params.geoplace.district);
              if(publicUsers.length != data.length) setPublicUsers(data);
              setLoadEnd(true)
            }
            
        })()
        return () => unsubscribe;
    }, [props.navigation, props.route.params?.event_id, props.route.params?.geoplace])
  )  

  useEffect(() => {
    setLoadEnd(false)
    return () => {   }
  }, [publicUsers])


  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "transparent" }}>
     
        <View style={[styles.container]}>
        <ScreenHeader backPress={props.navigation.goBack}></ScreenHeader>
        {(loadEnd == false && publicUsers.length == 0) && <LoadingList></LoadingList> }
        {(loadEnd == true && publicUsers.length == 0) &&  <EmptyMessage></EmptyMessage>}
        {(publicUsers.length > 0) && <HeaderTop></HeaderTop>}
        
        {(publicUsers.length > 0) && <FlatList
            data={publicUsers}
            renderItem={renderItem}
            refreshing={refresh}
            extraData={extendedState}
            keyExtractor={item => item.id}
        /> }
      </View>
    </SafeAreaView>
  )
  
}

const styles = StyleSheet.create({
  emptyView: {
    flex: 1,
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: '#fff'
  },
  emptyContainer: {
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
  backButton: {
    marginTop:10
  },
      header: {
      top: 0,
      left: 0,
      right: 0,
      backgroundColor: '#ef5255',
      overflow: 'hidden',
      height: 200,
    },
    headerBackground: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      width: null,
      height:340,
      resizeMode: 'cover',
    },
    topBar: {
      backgroundColor:'#f8f8f8',
      justifyContent:'center',
      padding:25,
      alignItems: 'center',
      alignContent:'center',
      alignSelf:'center',
      textAlign:'center',
      top: 0,
      left: 0,
      right: 0,
    },
    title: {
      color: 'white',
      fontSize: 20,
    },

    invitedText: {
      backgroundColor:'#00b894',
      padding:4,
      borderRadius:4,
      fontSize:11,
      color:'#fff'
    },
    locationName: {
      alignSelf:'center', alignContent:'center', textAlign:'center'
    },
    locationTint: {
      paddingTop:10
    }
})