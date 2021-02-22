import React, {useContext, useEffect, useState} from 'react'
import {View, Image, StyleSheet, SafeAreaView, FlatList, Alert} from 'react-native';
import { LoaderContext } from '../../components/loader-context'
import { getPublicUser } from '../../services/events';
import { Icon, ListItem, Text, Button, Divider } from '@ui-kitten/components';
import { Avatar } from '@ui-kitten/components';
import { LoadingList } from '../../components/skeleton-loaders';
import { useFocusEffect } from '@react-navigation/native';
import { showToastr } from "../../services/toastr";
import { addInvitation, getInvitations } from '../../services/events';


export const InvitationPublic = (props) => {
  const {setVisible} = useContext(LoaderContext);
  const [geoplace, setGeoplace] = useState(null);
  const [publicUsers, setPublicUsers] = useState([]);
  const [eventId, setEventId] = useState(0);
  const [onload, setLoad] = useState(true)
  const [extendedState, setExtendedState] = useState([])

  const InviteUser = (item) => {
    Alert.alert("Onay", "Davet göndermek istediğinize emin misiniz ?", [
      {
        text: "Hayır",
        onPress: () => null,
        style: "cancel"
      }, {  
           text: "Tamam", onPress: () => { 
            /* get user current gsm */
            const invitedUser = [{
              name: item.fullname,
              phone: item.phone
            }]
            addInvitation(eventId, invitedUser)
            .then(() => {
              // navigation && navigation.navigate("EventDetail", { screen: "EventDetail", params: { uid: route.params.event_id} })
              showToastr("Davet isteğiniz iletildi.", "success");
            }).catch(e => {
              showToastr("Ups! Bir sorun oldu. Tekrar deneyin", "error");
            })
            
            }
      }]);
  }
  
  const goBack = () => {
    props.navigation.goBack();
  }

  const EmptyMessage = (): React.ReactElement => {
  
    return (
      <View style={styles.emptyView}>
        <Image source={require('../../assets/images/no-message.png')} style={{width: 150,height: 150}}/>
        <Text category='h4' style={{alignSelf:'center', alignContent:'center', textAlign:'center'}}>{geoplace?.province} / {geoplace?.district} </Text>
        <Text appearance='hint' style={{paddingTop:10}}> bölgesinde davete açık kişi bulunamadı!</Text>
        <Button  delayPressIn={0} style={styles.backButton} onPress={goBack}  size='small'>GERİ DÖN</Button>
        
        <Divider></Divider>

      </View>
    )
  }

  const renderItemIcon = (phone) => {
    const isSelected = extendedState .find(f => f == phone)
    return (
        isSelected && <Text style={styles.invitedText} category='s2'> Davet Edildi</Text>
    )

    // <Button size='tiny'>Davet Edildi</Button> 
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
    return (
        <ListItem
            disabled={true}
            key={item.id}
            title={`${item.fullname}`}
            description={`${geoplace.province} / ${geoplace.district}`}
            delayPressIn={0}
            onPress={() => InviteUser(item)}
            accessoryLeft={() => <AvatarIcon item={item}></AvatarIcon> }
            accessoryRight={() =>  renderItemIcon(item.phone) }
        />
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
        setLoad(true)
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
              setPublicUsers(data);
            }
            setLoad(false)
        })()
        return () => unsubscribe;
    }, [props.navigation, props.route.params?.event_id, props.route.params?.geoplace])
  )  

  return (
    <SafeAreaView style={[styles.container]}>
        
      <View style={[styles.header]}>
          <Image
            style={[styles.headerBackground]}
            source={require('../../assets/images/image-background.png')}
          />
      </View>

      <View style={[styles.topBar]}>
          <Text style={[styles.locationText, {marginTop:30}]}>{geoplace?.province} / {geoplace?.district}</Text>
          <Text style={[styles.title, {marginTop:30}]}>Konumu İçin Tüm Davete Açık Kullanıcılar</Text>
          <Text style={[styles.desc, {marginTop:10}]}>Davetin gerçekleşeceği konumda tüm davetlere katılabilen özel kullanıcılara davet gönderebilirsiniz. 
          </Text> 
      </View>       
      
      { onload && <LoadingList></LoadingList> }

      {
         !onload && publicUsers.length > 0 ?  <FlatList
           data={publicUsers}
           renderItem={renderItem}
           extraData={extendedState}
           keyExtractor={item => item.id}
       /> : <EmptyMessage></EmptyMessage>
      }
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
  container: {
    flex:1,
    backgroundColor: '#fff'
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
      height: 340,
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
      marginTop: 70,
      height: 70,
      alignItems: 'center',
      justifyContent: 'center',
      alignContent:'center',
      alignSelf:'center',
      textAlign:'center',
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
    },
    title: {
      color: 'white',
      fontSize: 20,
    },
    locationText: {
      color: 'white',
      fontSize: 27,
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
    }
})