import React from 'react';
import MapView, {Marker} from 'react-native-maps';
import { StyleSheet, View, Dimensions } from 'react-native';
import {LeftBackButton} from '../components/icons';
import {Button} from '@ui-kitten/components';




const BackButton = (props): React.ReactElement => {
    return (
        props.showBackBtn === true &&  <Button style={styles.positionInBottom}
        appearance='ghost'
        size='giant'
        status='control'
        accessoryLeft={LeftBackButton}
      />
    )
}


export const Gmap = (props): React.ReactElement => {
  const markers = props.markers;
    return ( 
      <View style={styles.container}>

          <BackButton showBackBtn={props.showBackBtn}></BackButton>
       
          <MapView style={styles.mapStyle}>
          {markers.map((marker, index) => (
            <Marker key={index}
              coordinate={marker}
            />
          ))}
      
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
    height: Dimensions.get('window').height,
  },
  positionInBottom: {
      position: 'absolute',
      backgroundColor:'#00000029',
      width: 50,
      height: 50,
      top: 20,
      right: Dimensions.get('window').width - 70,
      zIndex: 100,
  }
});
