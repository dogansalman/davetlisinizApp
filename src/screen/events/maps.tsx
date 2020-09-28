import React from 'react';
import LoaderContext from "../../components/loader-context";
import MapView from 'react-native-maps';
import { StyleSheet, Text, View, Dimensions } from 'react-native';
import { showToastr } from "../../services/toastr";
import {Gmap} from '../../components/map-component'
export default class Maps extends React.Component {
  static contextType = LoaderContext;
  
  constructor(props) {
    super(props)
  }

  render() {
    return (
      null
      // <Gmap markers={[{latitude: 41.155812, longitude: 27.813732}]}></Gmap>
    )
  }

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
});