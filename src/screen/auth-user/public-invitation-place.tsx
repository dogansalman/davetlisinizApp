import React, {useContext, useEffect, useState, useRef} from 'react'
import {View, Image, StyleSheet, Dimensions} from 'react-native';
import {LoaderContext} from '../../components/loader-context'
import {Text} from '@ui-kitten/components';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import {setPublicPermissionPlace} from '../../services/user-auth';
import {UserProfileContext} from '../../components/profile-context';

export const PublicInvitationPlace = ({navigation, route}): React.ReactElement => {
  
  let placesRef = useRef();
  const {setVisible} = useContext(LoaderContext);
  const {profile} = useContext(UserProfileContext);

  const getAddrFromGeoResult = (type, result, field) => {
    let fieldValue = null;
    result.find(f => {
      var a  = f.types.findIndex(t => t == type);
        if(a > -1) fieldValue = f[field]
      })
    return fieldValue; 
  }
  
  const EmptyMessage = (): React.ReactElement => {
    return (
      <View style={styles.emptyView}>
        <Image source={require('../../assets/images/no-message.png')} style={{width: 150,height: 150}}/>
        <Text category='h4' style={{alignSelf:'center'}}>Bildirim Bulunamadı. </Text>
        <Text appearance='hint' style={{paddingTop:10}}>Bir bildirim aldığınızda burada görüntüleyebilirsiniz.</Text>
      </View>
    )
  }

  const deviceWidth = Dimensions.get("window").width;

  /* onPress places item */
  const onSelectPlace = (location) => {
    const province = getAddrFromGeoResult('administrative_area_level_1', location.address_components, 'long_name');
    const district = getAddrFromGeoResult('administrative_area_level_2', location.address_components, 'long_name');
    
    if(profile.public_to_invitation) setPublicPermissionPlace(province, district).then(() => {
      // Todo add allowed province&distinct in user documents
      
    })
    
    // clear search text
    placesRef.current.setAddressText("");
  }

  useEffect(() => {
    return () => {};
  },[])
 
  return (

    <GooglePlacesAutocomplete
    ref={placesRef}
    placeholder='Konum Arayın (Örnek: İstanbul)'
    minLength={2} // minimum length of text to search
    // autoFocus={true}
    returnKeyType={'search'} // Can be left out for default return key https://facebook.github.io/react-native/docs/textinput.html#returnkeytype
    keyboardAppearance={'light'} // Can be left out for default keyboardAppearance https://facebook.github.io/react-native/docs/textinput.html#keyboardappearance
    fetchDetails={true}
    renderDescription={row => row.description} // custom description render
    onPress={(data, details = null) => { onSelectPlace(details) }}
    enablePoweredByContainer={false}
    getDefaultValue={() => ''}
    query={{
      // available options: https://developers.google.com/places/web-service/autocomplete
      key: 'AIzaSyCf0SYxdYtxoSDWGXDNqdf73Rn1eawzQMQ',
      language: 'tr', // language of the results
      types: '(regions)', // default: 'geocode'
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

    currentLocation={false} // Will add a 'Current location' button at the top of the predefined places list
    nearbyPlacesAPI='GoogleReverseGeocoding' // Which API to use: GoogleReverseGeocoding or GooglePlacesSearch
    renderRow= {(item) => {
        item.structured_formatting
        return(
            <Text>{item.description}</Text>
        )
    }}
    filterReverseGeocodingByTypes={['locality', 'administrative_area_level_3']} // filter the reverse geocoding results by types - ['locality', 'administrative_area_level_3'] if you want to display only cities
    //predefinedPlaces={[homePlace, workPlace]}

    debounce={100} // debounce the requests in ms. Set to 0 to remove debounce. By default 0ms.
  />
  )
  
}

const styles = StyleSheet.create({
  emptyView: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: '#fff'
  }
})