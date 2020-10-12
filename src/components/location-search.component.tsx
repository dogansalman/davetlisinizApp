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
        minLength={2} // minimum length of text to search
        listViewDisplayed={true}    // true/false/undefined
        fetchDetails={true}
        onPress={(data, details = null) => { // 'details' is provided when fetchDetails = true
            console.log(details.geometry.location);
            console.log("asdasdasdasd");
        }}
        query={{
            key: 'AIzaSyCf0SYxdYtxoSDWGXDNqdf73Rn1eawzQMQ',
            language: 'tr',
            components: 'country:tr',
        }}
        nearbyPlacesAPI='GooglePlacesSearch'
        debounce={300}
        currentLocation={false}
        disableScroll={false}
        isRowScrollable={true}
        enablePoweredByContainer={false}
        styles={{}}
      />

    )
  }

}