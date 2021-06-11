import React, {useEffect} from 'react'
import { Dimensions, View, SafeAreaView} from 'react-native';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import { useHeaderHeight } from '@react-navigation/stack';
import {ScreenHeader} from '../components/screen-header'  

/* Google Places Docs
  https://github.com/FaridSafi/react-native-google-places-autocomplete
*/

export const PlacesAutoComplete = ({navigation, route}) => {
  let placesRef = React.useRef();
  const deviceWidth = Dimensions.get("window").width;

  /* onPress places item */
  const onSelectPlace = (location) => {
    // used function in props
    route.params.setLatLng(location)

    // clear search text
    placesRef.current.setAddressText("");
    navigation.goBack();
  }

  useEffect(() => {
    // on focus clear search text
    const unsubscribe = navigation.addListener('focus', () => {
      placesRef.current.setAddressText("");
    })
    return unsubscribe;
  }, [navigation])


  return (
      <SafeAreaView style={{flex:1, backgroundColor:'#fff'}}>
        
        <View style={{flex:1}}>
        <ScreenHeader title='Konum Arayın' backPress={navigation.goBack}></ScreenHeader>
          <View style={{backgroundColor:'#fff', flex:1, marginTop: useHeaderHeight()}}>
        
            <GooglePlacesAutocomplete
                ref={placesRef}
                placeholder='Konum Arayın (Örnek: İstanbul)'
                minLength={2}
                fetchDetails={true}
                renderDescription={row => row.description} // custom description render
                onPress={(data, details = null) => { onSelectPlace(details.geometry.location) }}
                enablePoweredByContainer={false}
                query={{
                  key: 'AIzaSyCf0SYxdYtxoSDWGXDNqdf73Rn1eawzQMQ',
                  language: 'tr', // language of the results
                  types: ['administrative_area_level_2', 'administrative_area_level_1', 'cities'], // default: 'geocode'
                  components: 'country:tr',
                }}
                styles={{
                  textInputContainer: {
                    height:50,
                    backgroundColor: '#fff',
                    borderBottomColor:'#f6f6f6',
                    borderBottomWidth:1
                  },
                  row: {
                    width: deviceWidth
                  },
                  description: {
                    fontWeight: 'bold'
                  },
                  predefinedPlacesDescription: {
                    color: '#fff'
                  }
                }}
                currentLocation={false}
                currentLocationLabel="Konumumu Kullan"
                nearbyPlacesAPI='GooglePlacesSearch'
                GooglePlacesSearchQuery={{
                  rankby: 'distance',
                  type: 'cafe'
                }}
                GooglePlacesDetailsQuery={{fields: 'geometry'}}
                filterReverseGeocodingByTypes={['locality', 'administrative_area_level_3']} 
                debounce={0}
            />
          </View> 
        </View>
      </SafeAreaView>
    
 )
}


  
