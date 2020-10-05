import React, {useState} from 'react';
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

let mapRef = React.createRef();





export const Gmap = (props): React.ReactElement => {
  const [marker, setMarker] = useState({
    latitude: 39.030310,
    longitude:  33.676938,
    latitudeDelta: 7,
    longitudeDelta: 7,
  });
  
  const addMarker = (e) => {
    setMarker(e.nativeEvent.coordinate);
  }
  
    return ( 
      <View style={styles.container}>

          <BackButton showBackBtn={props.showBackBtn}></BackButton>
       
          <MapView style={styles.mapStyle}
            ref={(ref) => { mapRef = ref }}
            onPress={(e) => addMarker(e)}
            initialRegion={{
              latitude: 39.030310,
              longitude:  33.676938,
              latitudeDelta: 7,
              longitudeDelta: 7,
            }}
          >
         
         <Marker draggable={true} coordinate={marker}/>  
         
          
            
      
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
