import React from 'react';
import MapView, {Marker} from 'react-native-maps';
import { StyleSheet, View, Dimensions } from 'react-native';


let marker = null;
let mapRef = React.createRef();

export default class Gmap extends React.Component {

  constructor(props) {
    super(props)
  }
  componentDidMount() {
    mapRef.fitToSuppliedMarkers(
      [marker],
      true, // not animated
    )
  }

  addMarker = (e) => {
    this.setState({marker: e.nativeEvent.coordinate})
    marker = e.nativeEvent.coordinate;
  }

  render() {
    return (
      <View style={styles.container}>
          <MapView style={[styles.mapStyle, {height: this.props.height}]}
            ref={(ref) => { mapRef = ref }}
            onPress={(e) => this.addMarker(e)}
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

// export function getMarker() {
//   return this.marker
// }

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
  }
});
