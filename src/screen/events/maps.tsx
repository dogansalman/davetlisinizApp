import React from 'react';
import {LoaderContext} from "../../components/loader-context";
import { StyleSheet, Dimensions } from 'react-native';
import Gmap from '../../components/map-component'

export default class Maps extends React.Component {
  static contextType = LoaderContext;
  
  constructor(props) {
    super(props)
  }

  render() {
    return (
      <Gmap marker={{latitude: 41.155812, longitude: 27.813732}} height={Dimensions.get('window').height} props={this.props}></Gmap>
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