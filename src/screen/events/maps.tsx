import React, {useEffect, useState} from 'react';
import { StyleSheet, Dimensions, View, Text } from 'react-native';
import {Button} from '@ui-kitten/components';
import MapView, {Marker} from 'react-native-maps';
import {CloseXIcon} from '../../components/icons';

export const Maps = ({navigation, route}): React.ReactElement => {

  

  let mapRef = React.useRef();  
  const [region, setRegion] = useState(null);

  useEffect(() => {
     const unsubscribe = navigation.addListener('focus', () => {
      const cord = Object.assign(route.params.latlng, {
        latitudeDelta: .0099,
        longitudeDelta: .0099,
      })
      setRegion(cord);
      mapRef.animateToRegion(cord);
    })
    return unsubscribe;
  })
  return (
    <View style={{flex:1}}>
      <MapView  ref={((r) => mapRef = r)} style={style.mapStyle} initialRegion={region}>
            {region && <Marker draggable={false} coordinate={region} />}
      </MapView>
      <Button onPress={navigation.goBack} accessoryLeft={CloseXIcon} style={style.backButton} appearance="ghost" size='giant' status='basic'></Button>
    </View>
  )
}

const style = StyleSheet.create({
  mapStyle: {
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height,
  },
  backButton: {
    position:'absolute', 
    zIndex:999,
    top:5,
    right: 10,
  }
})
export default Maps
