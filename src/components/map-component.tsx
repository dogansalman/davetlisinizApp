import React from 'react';
import MapView, {Marker} from 'react-native-maps';
import { StyleSheet, View, Dimensions } from 'react-native';


let marker = null;
let mapRef = React.createRef();

export default class Gmap extends React.Component {

  constructor(props) {
    super(props)
    this.state = {
      marker: {
          latitude: 39.030310,
          longitude:  33.676938,
          latitudeDelta: 7,
          longitudeDelta: 7,
        }
    }
  }

  addMarker = (e) => {
    this.setState({marker: e.nativeEvent.coordinate})
    marker = e.nativeEvent.coordinate
  }

  render() {
    return (
      <View style={styles.container}>
          <MapView style={styles.mapStyle}
            ref={(ref) => { mapRef = ref }}
            onPress={(e) => this.addMarker(e)}
            initialRegion={{
              latitude: 39.030310,
              longitude:  33.676938,
              latitudeDelta: 7,
              longitudeDelta: 7,
            }}
          >
         <Marker draggable={true} coordinate={this.state.marker}/></MapView>
      </View>
    )
  }
}


export function getMarker() {
  return marker;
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
  }
});
