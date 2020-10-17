import React from 'react'
import { Dimensions, StyleSheet, View, Text } from 'react-native';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import { Divider } from '@ui-kitten/components'


const deviceWidth = Dimensions.get("window").width;
const deviceHeight = Dimensions.get("window").height;


let places = null;


export default class PlacesAutoComplete extends React.Component {

  constructor(props) {
    super(props)
  }


  componentDidMount() {
 
  }
  render() {
    return (

      <View style={{ backgroundColor: '#fff', paddingTop: 50, flex: 1 }}>
        <Divider></Divider>
        <GooglePlacesAutocomplete
          placeholder='Konum Arayın (Örnek: İstanbul)'
          minLength={2} // minimum length of text to search
          autoFocus={true}
          returnKeyType={'search'} // Can be left out for default return key https://facebook.github.io/react-native/docs/textinput.html#returnkeytype
          keyboardAppearance={'light'} // Can be left out for default keyboardAppearance https://facebook.github.io/react-native/docs/textinput.html#keyboardappearance
          fetchDetails={true}
          renderDescription={row => row.description} // custom description render
          onPress={(data, details = null) => {
            //console.log(data, details);
            places = {
              data: data,
              details: details
            }


            const { route } = this.props;
            route.params.setLatLng(JSON.stringify(details.geometry.location))
           

            this.props.navigation.goBack();
            // if(this.props.onLocationPicked)     this.props.onLocationPicked(details)
          }}
          enablePoweredByContainer={false}

          getDefaultValue={() => ''}

          query={{
            // available options: https://developers.google.com/places/web-service/autocomplete
            key: 'AIzaSyCf0SYxdYtxoSDWGXDNqdf73Rn1eawzQMQ',
            language: 'tr', // language of the results
            types: '(cities)', // default: 'geocode'
            components: 'country:tr',
          }}
          
          textInputProps={{
            ref: (textInput) => {   setTimeout(() => textInput && textInput.focus(), 100);},
          }}
          
          styles={{
            textInputContainer: {
              backgroundColor: '#fff',
            },
            row: {
              width: deviceWidth
            },
            description: {
              fontWeight: 'bold'
            },
            predefinedPlacesDescription: {
              color: '#1faadb'
            }
          }}

          currentLocation={true} // Will add a 'Current location' button at the top of the predefined places list
          currentLocationLabel="Current location"
          nearbyPlacesAPI='GooglePlacesSearch' // Which API to use: GoogleReverseGeocoding or GooglePlacesSearch
          GoogleReverseGeocodingQuery={{
            // available options for GoogleReverseGeocoding API : https://developers.google.com/maps/documentation/geocoding/intro
          }}
          GooglePlacesSearchQuery={{
            // available options for GooglePlacesSearch API : https://developers.google.com/places/web-service/search
            rankby: 'distance',
            type: 'cafe'
          }}

          GooglePlacesDetailsQuery={{
            // available options for GooglePlacesDetails API : https://developers.google.com/places/web-service/details
            fields: 'geometry',
          }}

          filterReverseGeocodingByTypes={['locality', 'administrative_area_level_3']} // filter the reverse geocoding results by types - ['locality', 'administrative_area_level_3'] if you want to display only cities
          //predefinedPlaces={[homePlace, workPlace]}

          debounce={200} // debounce the requests in ms. Set to 0 to remove debounce. By default 0ms.
        />
      </View>

    )
  }
}
export function getSelectedPlace() {
  return places;
}