import React from 'react'
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';

export default class LocationSeachInput extends React.Component {

  constructor(props) {
    super(props)
  }

  render() {
    return(
      <GooglePlacesAutocomplete
        placeholder='Search'
        onPress={(data, details = null) => {
          // 'details' is provided when fetchDetails = true
          console.log(data, details);
        }}
        query={{
          key: 'AIzaSyCkIx4yvBRoZzEVDTpVfn1GYm6xLnSvjV8',
          language: 'tr',
        }}
      />

    )
  }

}