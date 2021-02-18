import React from 'react';
import MapView, {Marker} from 'react-native-maps';
import {Button} from '@ui-kitten/components';
import { StyleSheet, View, Dimensions, Platform } from 'react-native';
import { SearchIcon } from '../components/icons';

let mapRef = React.createRef();

export function getMapRef() {
  return mapRef;
}

export const initialLatLng = {
  latitude: 39.030310,
  longitude:  33.676938,
  latitudeDelta: 7,
  longitudeDelta: 7
}


export const  Gmap = (props) =>  {

  return (
    <View style={styles.container}>
        <Button style={styles.searchCoordButton}
          appearance="ghost"
          accessoryRight={SearchIcon}
          delayPressIn={0}
          onPress={props.onPressPlaces}
          status="basic"/>
          
        <MapView style={[styles.mapStyle, {height: props.height}]}
          ref={(ref) => { mapRef = ref }}
          onPress={(e) => props.setLatLng(e)}
          initialRegion={initialLatLng}
        >
        {props.marker && <Marker draggable={true} onDragEnd={(e) => props.setLatLng(e)} coordinate={props.marker}/>} 
       
       </MapView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapStyle: {
    width: Dimensions.get('window').width,
  },
  searchCoordButton: {
    position:'absolute',
    right:5,
    zIndex:5,
    top:0,
    backgroundColor:'#fff',
    elevation: (Platform.OS === 'android') ? 50 : 0

  }
});
