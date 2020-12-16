import React, {useEffect, useState} from 'react';
import { StyleSheet, Dimensions, View } from 'react-native';
import {Button} from '@ui-kitten/components';
import MapView, {Marker} from 'react-native-maps';
import {BackArrowButtonIcon} from '../../components/icons';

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
            <Marker draggable={false} coordinate={region} />
      </MapView>

      <Button accessoryLeft={BackArrowButtonIcon} style={style.backButton} appearance='outline' status='primary'>
        GERİ
      </Button>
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
    bottom:0,
    alignContent:'center',
    alignItems:'center',
    alignSelf:'center',
    textAlign:'center'
  }
})
export default Maps
