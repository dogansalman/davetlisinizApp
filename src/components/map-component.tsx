import React from 'react';
import MapView, {Marker} from 'react-native-maps';
import {Button} from '@ui-kitten/components';
import { StyleSheet, View, Dimensions } from 'react-native';
import { SearchIcon } from '../components/icons';

let marker = {
  latitude: 39.030310,
  longitude:  33.676938,
  latitudeDelta: 7,
  longitudeDelta: 7,
};
let mapRef = React.createRef();

export default class Gmap extends React.Component {

  constructor(props) {
    super(props)
  }

  componentDidMount() {
    // mapRef.fitToSuppliedMarkers(
    //   [marker],
    //   true, 
    // )   
    //console.log(mapRef.fitToSuppliedMarkers)

  }

  addMarker = (e) => {
    this.setState({marker: e.nativeEvent.coordinate})
    marker = e.nativeEvent.coordinate;
  }
  fitToMarker = () => {
     mapRef.fitToSuppliedMarkers(
      [this.props.marker],
      true, 
    )   
  }

  render() {
    
    return (
      <View style={styles.container}>
          <Button style={styles.searchCoordButton}
            appearance="ghost"
            accessoryRight={SearchIcon}
            onPress={this.props.onPressPlaces}
            status="basic">
          </Button>
          <MapView style={[styles.mapStyle, {height: this.props.height}]}
            ref={(ref) => { mapRef = ref }}
            onPress={(e) => this.addMarker(e)}
            // onLayout={() => mapRef.fitToCoordinates([this.props.marker], { edgePadding: { top: 50, right: 10, bottom: 10, left: 10 }, animated: false })} 
            initialRegion={{
              latitude: 39.030310,
              longitude:  33.676938,
              latitudeDelta: 7,
              longitudeDelta: 7,
            }}
          >
         <Marker draggable={true} onDragEnd={(e) => this.props.setLatLng(e)} coordinate={this.props.marker}/></MapView>
      </View>
    )
  }
}

export function getMapRef() {
  return mapRef;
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
