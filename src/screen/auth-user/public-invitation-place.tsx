import React, { useContext, useEffect, useState, useRef } from 'react'
import { View, Image, StyleSheet, Dimensions, FlatList, Alert, Easing, SafeAreaView, Animated, PointPropType} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { LoaderContext } from '../../components/loader-context'
import { Text, ListItem, Icon, Divider, Button } from '@ui-kitten/components';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import { setPublicPermissionPlace, getUserAllowedPlaces } from '../../services/user-auth';
import { UserProfileContext } from '../../components/profile-context';
import { showToastr } from '../../services/toastr'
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
  const deviceWidth = Dimensions.get("window").width;
  const [animatedHeight, setAnimatedHeight] = useState(new Animated.Value(0))
  const animationDuration = 300;

  const toggleDropdown = (toVal) => {
    Animated.timing(animatedHeight, {
        toValue: toVal,
        duration: animationDuration,
        easing: Easing.linear,
        useNativeDriver: false
    }).start()
  }


  /* TODO
    Mutlaka nasıl çalıştığını öğren !
    Docs: https://avarekodcu.com/konu/24/react-native-animasyonlar-animated-api
  */
  
  const interpolatedHeight = animatedHeight.interpolate({
    inputRange: [0, 1],
    outputRange: [10, 20]
  })


  /* Get geoplace from result */
  const getAddrFromGeoResult = (type, result, field) => {
    let fieldValue = null;
    result.find(f => {
      var a = f.types.findIndex(t => t == type);
      if (a > -1) fieldValue = f[field]
    })
    return fieldValue;
  }

  /* Empty list place message */
  const EmptyMessage = (): React.ReactElement => {
    return (
      <View style={styles.emptyView}>
        <Image source={require('../../assets/images/no-message.png')} style={{ width: 150, height: 150 }} />
        <Text category='h4' style={{ alignSelf: 'center' }}> Konum Bulunmuyor. </Text>
        <Text appearance='hint' style={{ paddingTop: 10, alignSelf:'center', textAlign:'center'}}>Seçtiğiniz bölgeden gelebilecek davetlere açık olduğunuzu belirtebilirsiniz.</Text>
      </View>
    )
  }
  
  /* Toggle button container animated view */
  const toggleTrashContainer = () => {
    const animationToValue = selectedPlaces.length > 0 ? 1 : 0;
    Animated.timing(animatedValue, {
      toValue: animationToValue,
      duration: 300,
      useNativeDriver: true
    }).start()
  };

  /* onPress places item */
  const onSelectPlace = (location) => {
    setVisible(true);
    const province = getAddrFromGeoResult('administrative_area_level_1', location.address_components, 'long_name');
    const district = getAddrFromGeoResult('administrative_area_level_2', location.address_components, 'long_name');
    
    if (!profile.public_to_invitation) return;
    
    (async () => {
      try {
        await setPublicPermissionPlace(province, district, profile.getFullName());
        
        const p = places;
        console.log(p.length, "PLEN")
        if(p.length == 0) {
          p.push({"district": [province || district],"id": province})
        } else {
          console.log("PLACES ELSE")
          const d =  {
            "district": [
              "Çorlu",
              "Süleymanpaşa",
            ],
            "id": "Tekirdağ",
          };
          
          const exist_province = p.find(i => i.id == province);
          if(exist_province) Object.assign(exist_province.district, district || province);
          //TODO: 
          if(!exist_province) p.push(d);
        }
        setPlaces(p);
        
        //placesRef.current.setAddressText('');
        setVisible(false);
        showToastr('Davete açık konum güncellendi', 'success')
      } catch (err) {
        showToastr(err, 'error')
        setVisible(false);
        //placesRef.current.setAddressText("");
      }
    })();

  }

  const renderItemIcon = (id) => {
    const isSelected = selectedPlaces.find(f => f == id);
    return (
      isSelected ? <Icon style={{ width: 32, height: 32 }} fill={'#ee5253'} name='checkmark-outline' /> : null
    )
  }

  /* Press place item  */
  const onPressSelectPlace = (id) => {
    const idx = selectedPlaces.findIndex(f => f == id);
    const sn_ = [...selectedPlaces];
    idx < 0 ? sn_.push(id) : sn_.splice(idx, 1)
    setSelectedPlace(sn_);
  }

  /* Render and sub render place item Province & District */
  const renderItem = ({item}) => {
    let districts = [];
    if( item.district) {
      districts = item.district.map(row => {
        if(row != item.id) {
          return (
            <ListItem
              key={row}
              title={`${row}`}
              delayPressIn={0}
              style={{paddingLeft:30, height:50}}
              onPress={() => onPressSelectPlace(row)}
              accessoryRight={() => renderItemIcon(row)}
            />
          )
        }
      })
    } 

    return (
      <View>
        <ListItem
          key={item.id}
          title={`${item.id}`}
          delayPressIn={0}
          style={{height:50}}
          onPress={() => onPressSelectPlace(item.id)}
          accessoryRight={() => renderItemIcon(item.id)}
        />

        {districts}
      </View>
    )
  }

  /* Press in trash button */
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

  /* Show hide HeaderTool when change selectedNotification state */
  useEffect(() => {
    toggleTrashContainer();
    return () => toggleTrashContainer
  }, [selectedPlaces, places])

  /* Get notification on focus screen */
  useFocusEffect(
    React.useCallback(() => {
      const unsubscribe = (async () => {
        // Clear selected geoplace when focus screen
        setSelectedPlace([]);
        // Toggle close search place view
        toggleDropdown(7)
        
        // Get geoplaces
        const data = await getUserAllowedPlaces();
        setPlaces(data);
        setLoad(false)
        
        // Clear geoplace search input value
        placesRef.current.setAddressText("");

      })()
      return () => unsubscribe;
    }, [navigation])
  )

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
      paddingTop: 0,
      flex: 1
    },
    deleteContainer: {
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

  return (
    <SafeAreaView style={styles.container}>

      { onload && <LoadingList top={60}></LoadingList>}

      <Animated.View style={styles.deleteContainer}>
        <View style={{ flex: 1, flexDirection: 'row', alignSelf: 'flex-end' }}>
          <Button onPress={onTrash} delayPressIn={0} appearance='ghost' style={{ width: 50, height: 50 }} accessoryLeft={TrashIcon} />
        </View>
      </Animated.View>

      <Animated.View style={[{ height: interpolatedHeight , backgroundColor:'#666'}]}>
        <GooglePlacesAutocomplete
          ref={placesRef}
          placeholder='Konum Arayın (Örnek: İstanbul)'
          minLength={2} 
          returnKeyType={'search'} 
          keyboardAppearance={'light'} 
          fetchDetails={true}
          renderDescription={row => row.description}
          onPress={(data, details = null) => { onSelectPlace(details) }}
          enablePoweredByContainer={false}
          getDefaultValue={() => ''}
          query={{
            key: 'AIzaSyCf0SYxdYtxoSDWGXDNqdf73Rn1eawzQMQ',
            language: 'tr', 
            types: '(regions)',
            components: 'country:tr',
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
          currentLocation={false}
          nearbyPlacesAPI='GoogleReverseGeocoding'
          renderRow={(item) => {
            item.structured_formatting
            return (
              <Text>{item.description}</Text>
            )
          }}
          filterReverseGeocodingByTypes={['locality', 'administrative_area_level_2']} 
          debounce={100}
          textInputProps={{
            onFocus: () => {toggleDropdown(100)},
            onBlur: () => { toggleDropdown(7)},
            onTextInput: () => {
              if(placesRef.current.getAddressText().length == 0) {
                toggleDropdown(7);
              } else {
                toggleDropdown(100);
              }
            }
          }}
        />
        <Divider></Divider>
      </Animated.View>
      {
        places.length == 0 ? <EmptyMessage></EmptyMessage> : <FlatList
          data={places}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          ListEmptyComponent={EmptyMessage}
        />
      }
    </SafeAreaView>
  )
}

