import React, {useContext, useState} from 'react'
import {useFocusEffect} from '@react-navigation/native'
import {View, Image, StyleSheet} from 'react-native';
import {LoaderContext} from '../../components/loader-context'
import {Text} from '@ui-kitten/components';




export const InvitationPublic = ({navigation, route}): React.ReactElement => {
  const {setVisible} = useContext(LoaderContext);
  const [geoplace, setGeoplace] = useState(null);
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

  useFocusEffect(
    React.useCallback(() => {
      console.log("onfocus")
      // set address and eventId from route params
      setEventId(route.params.event_id)
      setGeoplace(route.params.geoplace)

    }, [])
  )
 
  return(
    <Text>Lorem ipsum sit amet {eventId} -  {geoplace.province}</Text>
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
  }
})