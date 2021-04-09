import React, {useEffect, useState} from 'react';
import { StyleSheet, Dimensions, View } from 'react-native';
import {Button, Text, Card} from '@ui-kitten/components';
import MapView, {Marker} from 'react-native-maps';
import {CloseXIcon} from '../../components/icons';

export const Maps = ({navigation, route}) => {

  let mapRef = React.useRef();  
  const [region, setRegion] = useState(null);
  const [geoplace, setGeoplace] = useState(null);
  const Header = () => (
    <View>
      <Text category='h6'>{geoplace?.district} / {geoplace?.province}</Text>
      <Text category='s1'>{geoplace?.formatted_address}</Text>
    </View>
  );
  

  useEffect(() => {
     const unsubscribe = navigation.addListener('focus', () => {
      const cord = Object.assign(route.params.latlng, {
        latitudeDelta: .0099,
        longitudeDelta: .0099,
      })
      setRegion(cord);
      setGeoplace(route.params.geoplace)
      
      mapRef.animateToRegion(cord);
    })
    return unsubscribe;
  })
  return (
    <View style={{flex:1, backgroundColor:'#fff'}}>
      
         <Button onPress={navigation.goBack} accessoryLeft={CloseXIcon} style={style.backButton} appearance="ghost" size='giant' status='basic'></Button>

      <View style={{flex:.2}}>
      <Card style={style.card} header={Header}>
        <Text>With Header</Text>
      </Card>
      </View>
      <View style={{flex:.8}}>
        <MapView  ref={((r) => mapRef = r)} style={style.mapStyle} initialRegion={region}>
              {region && <Marker draggable={false} coordinate={region} />}
        </MapView>
     
      </View>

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
  },
  card: {
    margin: 2,
  },
})
export default Maps
