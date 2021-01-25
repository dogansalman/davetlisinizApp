import React, { useContext, useEffect, useState, useRef } from 'react'
import { View, Image, StyleSheet, Dimensions, FlatList, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { LoaderContext } from '../../components/loader-context'
import { Text, ListItem, Icon, Divider, Button } from '@ui-kitten/components';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import { setPublicPermissionPlace, getUserAllowedPlaces } from '../../services/user-auth';
import { UserProfileContext } from '../../components/profile-context';
import { showToastr } from '../../services/toastr'
import { SafeAreaView } from 'react-native';
import { Animated } from "react-native";
import { TrashIcon } from '../../components/icons';
import { LoadingList } from '../../components/skeleton-loaders';

export const PublicInvitationPlace = ({ navigation, route }): React.ReactElement => {

  let placesRef = useRef();
  const { setVisible } = useContext(LoaderContext);
  const screenWidth = Dimensions.get('screen').width;
  const { profile } = useContext(UserProfileContext);
  const [animatedValue, setAnimatedValue] = useState(new Animated.Value(0))
  const [onload, setLoad] = useState(true);
  const [places, setPlaces] = useState([]);
  const [selectedPlaces, setSelectedPlace] = useState([]);

  const getAddrFromGeoResult = (type, result, field) => {
    let fieldValue = null;
    result.find(f => {
      var a = f.types.findIndex(t => t == type);
      if (a > -1) fieldValue = f[field]
    })
    return fieldValue;
  }

  const EmptyMessage = (): React.ReactElement => {
    return (
      <View style={styles.emptyView}>
        <Image source={require('../../assets/images/no-message.png')} style={{ width: 150, height: 150 }} />
        <Text category='h4' style={{ alignSelf: 'center' }}>Bildirim Bulunamadı. </Text>
        <Text appearance='hint' style={{ paddingTop: 10 }}>Bir bildirim aldığınızda burada görüntüleyebilirsiniz.</Text>
      </View>
    )
  }

  const toggleHeaderTool = () => {
    const animationToValue = selectedPlaces.length > 0 ? 1 : 0;
    Animated.timing(animatedValue, {
      toValue: animationToValue,
      duration: 300,
      useNativeDriver: true
    }).start()
  };

  const deviceWidth = Dimensions.get("window").width;

  /* onPress places item */
  const onSelectPlace = (location) => {
    setVisible(true);
    const province = getAddrFromGeoResult('administrative_area_level_1', location.address_components, 'long_name');
    const district = getAddrFromGeoResult('administrative_area_level_2', location.address_components, 'long_name');

    if (!profile.public_to_invitation) return;

    (async () => {
      try {
        await setPublicPermissionPlace(province, district, profile.getFullName());
        showToastr('Davete açık konum güncellendi', 'success')
        placesRef.current.setAddressText("");
        setVisible(false);

      } catch (err) {
        showToastr(err, 'error')
        setVisible(false);
        placesRef.current.setAddressText("");
      }
    })();

  }

  const renderItemIcon = (id) => {
    const isSelected = selectedPlaces.find(f => f == id);
    return (
      !isSelected ? <Icon style={{ width: 32, height: 32 }} fill={'#ee5253'} name='bell-outline' /> : <Icon style={{ width: 32, height: 32 }} fill={'#ee5253'} name='checkmark-outline' />
    )
  }

  const onSelect = (id) => {
    const idx = selectedPlaces.findIndex(f => f == id);
    const sn_ = [...selectedPlaces];
    idx < 0 ? sn_.push(id) : sn_.splice(idx, 1)
    setSelectedPlace(sn_);
  }

  const renderItem = ({ item }) => {
    return (
      <ListItem
        key={item.id}
        title={`${item.title}`}
        description={`${item.message}`}
        delayPressIn={0}
        onPress={() => onSelect(item.id)}
        accessoryLeft={() => renderItemIcon(item.id)}
      />
    )
  }

  /* In press in trash button */
  const onTrash = () => {
    Alert.alert("Onay", "İşlem iptal edilecek emin misiniz ?", [
      {
        text: "Hayır",
        onPress: () => null,
        style: "cancel"
      }, {
        text: "Tamam", onPress: () => {
          //setVisible(true)
          //deleteNotifications(selectedNotification).then(r => {
          /* Remove id in selected notifications and reset notifications */
          const _clnntfy = places.filter(e => !selectedPlaces.includes(e.id))
          setPlaces(_clnntfy);
          setSelectedPlace([])
          //    setVisible(false)
          // }).catch(() => {
          //     showToastr("Beklenmedik bir sorun oldu.", "error");
          // })
        }
      }
    ]);
    return true;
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
    },
    container: {
      backgroundColor: '#fff',
      paddingTop: 50,
      flex: 1
    },
    notificationTool: {
      transform: [
        {
          translateY: animatedValue.interpolate({
            inputRange: [0, 1],
            outputRange: [-600, 0]
          })
        }
      ],
      height: 50,
      width: screenWidth,
      margin: 0,
      position: 'absolute',
      zIndex: 2,
      borderRadius: 5,
      backgroundColor: "rgba(0,0,0,0)",
      justifyContent: 'center'
    }
  })

  /* Show hide HeaderTool when change selectedNotification state */
  useEffect(() => {
    toggleHeaderTool();
    return () => toggleHeaderTool
  }, [selectedPlaces])

  // useEffect(() => {
  //   setLoad(true)
  //   // on focus clear search text
  //   const unsubscribe = navigation.addListener('focus', () => {
      
  //   })
  //   return unsubscribe;
  // }, [navigation])

  /* Get notification on focus screen */
  useFocusEffect(
    React.useCallback(() => {
      const unsubscribe = (async () => {
        const data = await getUserAllowedPlaces();
        setPlaces(data);
        setLoad(false)
        placesRef.current.setAddressText("");
      })()
      return () => unsubscribe;
    }, [navigation])
  )

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View style={styles.notificationTool}>
        <View style={{ flex: 1, flexDirection: 'row', alignSelf: 'flex-end' }}>
          <Button onPress={onTrash} delayPressIn={0} appearance='ghost' style={{ width: 50, height: 50 }} accessoryLeft={TrashIcon} />
        </View>
      </Animated.View>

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

        // textInputProps={{
        //   ref: (textInput) => {   setTimeout(() => textInput && textInput.focus(), 100);},
        // }}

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
        renderRow={(item) => {
          item.structured_formatting
          return (
            <Text>{item.description}</Text>
          )
        }}
        filterReverseGeocodingByTypes={['locality', 'administrative_area_level_3']} // filter the reverse geocoding results by types - ['locality', 'administrative_area_level_3'] if you want to display only cities
        //predefinedPlaces={[homePlace, workPlace]}

        debounce={100} // debounce the requests in ms. Set to 0 to remove debounce. By default 0ms.
      />

      {
        onload && <LoadingList></LoadingList>
      }
      {places.length == 0 ? <EmptyMessage></EmptyMessage> : <FlatList
        data={places}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        ListEmptyComponent={EmptyMessage}
      />}

    </SafeAreaView>
  )

}

