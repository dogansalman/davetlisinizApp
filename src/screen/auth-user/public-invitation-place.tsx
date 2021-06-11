import React, { useContext, useEffect, useState, useRef } from 'react'
import { View, StyleSheet, Dimensions, FlatList, Alert, Easing, SafeAreaView, Animated, BackHandler} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { LoaderContext } from '../../components/loader-context'
import { Text, ListItem, Icon, Button, IconElement } from '@ui-kitten/components';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import { setPublicPermissionPlace, getUserAllowedPlaces, deleteAllowedPlace } from '../../services/user-auth';
import { UserProfileContext } from '../../components/profile-context';
import { showToastr } from '../../services/toastr'
import { TrashIcon } from '../../components/icons';
import { LoadingList } from '../../components/skeleton-loaders';
import LottieView from 'lottie-react-native';
import {ScreenHeader} from '../../components/screen-header'   

export const PublicInvitationPlace = ({ navigation, route }) => {

  let placesRef = useRef();
  const { setVisible } = useContext(LoaderContext);
  const screenWidth = Dimensions.get('screen').width;
  const screenHeight = Dimensions.get('screen').height;
  const { profile } = useContext(UserProfileContext);
  const [animatedValue, setAnimatedValue] = useState(new Animated.Value(0))
  const [onload, setLoad] = useState(true);
  const [places, setPlaces] = useState([]);
  const [selectedPlaces, setSelectedPlace] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const deviceWidth = Dimensions.get("window").width;
  const [animatedHeight, setAnimatedHeight] = useState(new Animated.Value(0))
  const [isCollapseSearchInput, setCollapseSearchInput] = useState(false);
  const [showList, setShowList] = useState(true);

  const whiteBackArrowButton = (): IconElement => (
    <Icon fill={'#8f9bb3'}  style={{width: 25, height:25}} name='arrow-back-outline'></Icon>
  )

  const toggleHeightPlaceList = (toVal) => {
    Animated.timing(animatedHeight, {
        toValue: toVal,
        duration: 200,
        easing: Easing.linear,
        useNativeDriver: false
    }).start();
  }


  /*  İl ilçe seçimi işlemi ilk kurguda hata yapıldığı ve hatalı kurgunun üzerine devam edildiği için 
      oldukça karmaşık oldu. daha sonra yeniden iyileştirilmesi gerekebilir.
      Geoplace ile uyumlu olarak province/district olarak kayıt tutulmakta aynı zamanda eğer seçim  
      bir il(Merkez) ise il bilgiside ilçelerin tutulduğu district dizisine eklenmekte
  */
  
  const interpolatedHeight = animatedHeight.interpolate({
    inputRange: [0, 1],
    outputRange: [10, 20]
  })

  /* Native Back Action Handling */
  const backAction = () => {
    if(isCollapseSearchInput && placesRef.current.getAddressText().length == 0) {
      toggleHeightPlaceList(4);
      setCollapseSearchInput(false);
      return true;
    }
  };
    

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
       <LottieView autoPlay={true} style={{height: 120,backgroundColor: '#fff'}}source={require('../../assets/lottie/empty.json')}/>
        <Text category='h4' appearance='hint' style={{alignSelf:'center'}}>Konum Bulunamadı. </Text>
        <Text appearance='hint' category='p2' style={{paddingTop:10}}>Seçtiğiniz bölgeden gelebilecek davetlere açık olduğunuzu belirtebilirsiniz.</Text>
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

    // Get location name from geocoding api results
    const province = getAddrFromGeoResult('administrative_area_level_1', location.address_components, 'long_name');
    const district = getAddrFromGeoResult('administrative_area_level_2', location.address_components, 'long_name');
    
    // if user profile not set public_to_invitation 
    if (!profile.public_to_invitation) return;
    
    (async () => {
      try {
        // add to allowed geoplace to fstore
        await setPublicPermissionPlace(province, district, profile.getFullName(), profile.photo, profile.phone);

        const p = places;
        // check exist geoplace 
        const exist_province = p.find(i => i.id == province);
        if(exist_province) {
          // check exist distinct in province
          const exist_district = exist_province.district.find(f => f == province || f == district);
          // add district to exist province
          if(!exist_district) exist_province.district.push(district || province)
        } else {
          // add new province, district to places
          p.push({id: province, district: [district || province]});
        };
        // rerender list update state
        setPlaces(p);
        setVisible(false);
        placesRef.current.clear();
        setShowList(true)
        showToastr('Davete açık konum güncellendi', 'success')
      } catch (err) {
        showToastr(err, 'error')
        setVisible(false);
      }
    })();

  }

  /* Contact selected checkmark icon */
  const renderItemIcon = (item, id) => {
    const isSelected = selectedPlaces.find(f => f.province == item.id && f.district == id);
    return (
      isSelected ? <Icon style={{ width: 32, height: 32 }} fill={'#ee5253'} name='checkmark-outline' /> : null
    )
  }

  /* Press place item  */
  const onPressSelectPlace = (item, selectedPlace) => {    
    const idx = selectedPlaces.findIndex(f => f.province == item.id && f.district == selectedPlace);
    let sn_ = [...selectedPlaces];

    const province = places.find(f => f.id == selectedPlace);
    
    if(province) {
      province.district.forEach(d => { 
        const existPlaceIdx = selectedPlaces.findIndex(f => f.province == selectedPlace);
        
        if(existPlaceIdx < 0) {
          sn_.push({province: selectedPlace, district: d})
        } else {
          sn_ = sn_.filter(i => i.province != selectedPlace);
        }
      })
    } else {
      idx < 0 ? sn_.push({province: item.id, district: selectedPlace}) : sn_.splice(idx, 1)
    }
    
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
              onPress={() => onPressSelectPlace(item, row)}
              accessoryRight={() => renderItemIcon(item, row)}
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
          onPress={() => onPressSelectPlace(item, item.id)}
          accessoryRight={() => renderItemIcon(item, item.id )}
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
          setVisible(true);
          deleteAllowedPlace(selectedPlaces).then(() => {
            (async () => {
              setSelectedPlace([]);
              const data = await getUserAllowedPlaces();
              setPlaces(data);
              setVisible(false);
              showToastr("Bilgileriniz güncellendi", "success");
      
            })()
          }).catch(() => {
            showToastr("Bir sorun oluştu", "error");
            setVisible(false);
          })
          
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

  useEffect(() => {
    console.log(isCollapseSearchInput,"asdhas")
    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    );
    return () => backHandler.remove();
  }, [isCollapseSearchInput])
  /* Get notification on focus screen */
  useFocusEffect(
    React.useCallback(() => {
      console.log(searchTerm);
      const unsubscribe = (async () => {
        // Clear selected geoplace when focus screen
        setSelectedPlace([]);
        // Toggle close search place view
        toggleHeightPlaceList(4)
        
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
      backgroundColor: '#fff',
      padding:20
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
      zIndex: 10,
      borderRadius: 5,
      backgroundColor: "rgba(0,0,0,0)",
      justifyContent: 'center'
    },
    searchInputContainer: {
      height:50,
      flexDirection:'row', 
      }
  })

  return (
    
    <SafeAreaView style={styles.container}>
    <ScreenHeader title='Konum Seçin' backPress={navigation.goBack}></ScreenHeader>
      <Animated.View style={styles.deleteContainer}>
        <View style={{ flex: 1, flexDirection: 'row', alignSelf: 'flex-end' }}>
          <Button onPress={onTrash} delayPressIn={0} appearance='ghost' style={{ width: 50, height: 50 }} accessoryLeft={TrashIcon} />
        </View>
      </Animated.View>

      { onload && <LoadingList top={60}></LoadingList>}

      <View style={{backgroundColor:'#fff', height:50, flex: showList ? 0 : 1}}>
 
        <View style={{ flex:1, backgroundColor:'#fff'}}>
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
              getDefaultValue={() => null}
              query={{
                key: 'AIzaSyCf0SYxdYtxoSDWGXDNqdf73Rn1eawzQMQ',
                language: 'tr', 
                types: '(regions)',
                components: 'country:tr',
              }}
              styles={{

                textInputContainer: {
                  backgroundColor: '#fff',
                  marginBottom:20,
                  width: deviceWidth,
                  alignSelf:'center',
                  alignItems:'center',
                  alignContent:'center',
                },
                row: {
                  width: deviceWidth,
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
                return (
                  <Text>{item.description}</Text>
                )
              }}
              filterReverseGeocodingByTypes={['locality', 'administrative_area_level_2']} 
              debounce={100}
              textInputProps={{
                onFocus: () => {
                  toggleHeightPlaceList(100);
                  setCollapseSearchInput(true);
                },
                onBlur: () => { 
                  toggleHeightPlaceList(4);
                  setCollapseSearchInput(true);
                },
                onTextInput: (e, s) => {
                  
                  if(e.nativeEvent.range.start == 0 && e.nativeEvent.text == ""){
                    setShowList(true)
                    console.log("CLEAR")
                  } else {
                    setShowList(false)
                  }
                  
                  if(placesRef.current.getAddressText().length == 0) {
                    toggleHeightPlaceList(4);
                  } else {
                    toggleHeightPlaceList(100);
                  }
                }
              }}
            />
        </View>
      </View>
        
      {
        showList && <View style={{flex:1, width:deviceWidth, height:screenHeight, backgroundColor:'#fff'}}>
        <FlatList style={{paddingTop:0}} data={places} renderItem={renderItem} keyExtractor={item => item.id}
         ListEmptyComponent={EmptyMessage}
        />
        </View>
       
      }
    </SafeAreaView>
  )
}
