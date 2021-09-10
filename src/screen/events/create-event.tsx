import React, { useState, useContext, useEffect, useRef } from "react";
import { ScrollView, View, StyleSheet, Dimensions, Platform, SafeAreaView, Pressable, Keyboard } from "react-native";
import { useFocusEffect } from '@react-navigation/native'
import { Button, Card, Divider, Text } from "@ui-kitten/components";
import { PersonInList } from './components/event-person-list';
import MapView, { Marker } from 'react-native-maps';
import DateTimePicker from '@react-native-community/datetimepicker';
import { LoaderContext } from "../../components/loader-context";
import { TextField } from "../../components/textfield";
import { Validation } from "../../components/validation";
import { showToastr } from "../../services/toastr";
import { EventTypes } from "../../model/event-types";
import { BirthDaySvgIcon, ClockOutlineIcon, WeddingSvgIcon, JobInvitationSvgIcon, EngagementSvgIcon, CalendarOutlineIcon, PlusOutLineIcon, ChevronIconRight, ChevronIconLeft, EntertainmentSvgIcon, EventSvgIcon, OtherTypeSvgIcon } from '../../components/icons';
import { Gmap, getMapRef, initialLatLng } from '../../components/map-component';
import { EventPersonModel } from '../../model/event-person-model';
import EventPersonModal from './components/event-person-modal';
import { EventModel } from '../../model/event-model'
import { InfoLabel } from '../../components/info-label.component';
import { createOrUpdateEvent, getEvent } from '../../services/events';
import { uploadImage } from '../../services/storage';
import { EventCoverPhoto } from './components/event-cover-photo'
import ImageManipulation from '../../components/image-manipulation';
import { format } from "date-fns";
import Modal from 'react-native-modal';

export const CreateEventScreen = ({ route, navigation }) => {

  const deviceWidth = Dimensions.get("window").width;
  const deviceHeight = Dimensions.get("window").height;


  let previewMapRef = useRef();
  let personModalRef = useRef();
  let scrollViewRef = useRef();
  const { setVisible } = useContext(LoaderContext);

  const [mode, setMode] = useState('date');
  const [showDateDialog, setDateDialog] = useState(false);
  const [key, setKey] = useState('')
  const [dateValue, setDateValue] = useState(new Date())
  const [viewIndex, setViewIndex] = useState(0)
  const [doneButtonClicked, setDoneButtonClick] = useState(false)
  const [eventModel, setEvent] = useState(new EventModel())

  const [isVisibleEditor, setVisibleEditor] = useState(false);
  const [uri, setUri] = useState('');
  const [coverUri, setCoverUri] = useState('');

  const initialRegion = { latitude: 39.030310, longitude: 33.676938, latitudeDelta: 7, longitudeDelta: 7, }

  useFocusEffect(
    React.useCallback(() => {
      // Set focused screen in scrollview
      setDoneButtonClick(false)
      return () => {
      };
    }, []))

  useEffect(() => {
    setEvent({ ...eventModel, cover: uri })
  }, [uri])


  useEffect(() => {

    // if route has event detail set event for update
    if (route.params.event) {
      getEvent(route.params.event).then(event => {
        setEvent(event)
      })
    } else {
      setEvent(new EventModel())
    }

  }, [route.params.event])

  useEffect(() => {

    // MapView set region view area and zoom
    setTimeout(() => {
      if (route.params.event) {
        /* Auto scroll to seconds screen */
        scrollViewRef.current.scrollTo({ x: 1 * deviceWidth, animated: true });

      } else {
        // Auto scroll to first screen
        scrollViewRef.current.scrollTo({ x: 0, animated: true });
      }
    }, 500)
  }, [navigation, route.params])

  /* On Datepicker Change Value */
  const onChangePickerValue = (event, selectedDate) => {
    setDateDialog(!(Platform.OS === 'android'));

    if (!selectedDate) return;

    if (key == 'start_time') {
      const currentDate = selectedDate || eventModel.start_time;
      if (currentDate) {
        setDateValue(currentDate)
        setEvent({ ...eventModel, start_time: currentDate })
      }

    }
    if (key == 'end_time') {
      const currentDate = selectedDate || eventModel.end_time;
      if (currentDate) {
        setDateValue(currentDate)
        setEvent({ ...eventModel, end_time: currentDate })
      }
    }
    if (key == 'date') {
      const currentDate = selectedDate || eventModel.date;
      if (currentDate) {
        setDateValue(currentDate)
        setEvent({ ...eventModel, date: currentDate });
      }
    }

  };

  /* Event Date Format String */
  const formatDate = (date, is_date = true) => {
    return is_date ? format(date, "dd.LL.yyyy") : format(date, "HH:mm")
  }

  /* Datepicker'ın currentMode parametresine bağlı olarak gösterir */
  const showMode = (currentMode) => {
    setDateDialog(true)
    setMode(currentMode)
  };

  /* Tarih modunda datepicker'ı gösterir */
  const showDatepicker = (key) => {
    setDateValue(new Date(eventModel.date))
    setKey(key)
    showMode('date');
  };

  /* Saat modunda datepicker'ı gösterir */
  const showTimepicker = (key) => {
    setDateValue(new Date(eventModel[key]))
    setKey(key)
    setMode('time')
    showMode('time');
  };

  /* Change Coordinates*/
  const setLatLng = (latlng) => {
    if (!latlng) return;


    const _latlng = {
      latitude: latlng.nativeEvent ? latlng.nativeEvent.coordinate.latitude : latlng.lat,
      longitude: latlng.nativeEvent ? latlng.nativeEvent.coordinate.longitude : latlng.lng,
      latitudeDelta: 7,
      longitudeDelta: 7
    }
    setEvent({ ...eventModel, 'latlng': _latlng });

    let region = {
      latitude: latlng.nativeEvent ? latlng.nativeEvent.coordinate.latitude : latlng.lat,
      longitude: latlng.nativeEvent ? latlng.nativeEvent.coordinate.longitude : latlng.lng,
      latitudeDelta: 0.0043,
      longitudeDelta: 0.0034,
    };
    let previewRegion = {
      latitude: latlng.nativeEvent ? latlng.nativeEvent.coordinate.latitude : latlng.lat,
      longitude: latlng.nativeEvent ? latlng.nativeEvent.coordinate.longitude : latlng.lng,
      latitudeDelta: 0.0023,
      longitudeDelta: 0.0014,
    };
    previewMapRef.current.animateToRegion(previewRegion, 1000);
    getMapRef().animateToRegion(region, 1000)
  }

  /* Add EventPerson */
  const addNewEventPerson = (person: EventPersonModel) => {
    let _eventPersons = eventModel.eventPersons;
    _eventPersons.push(person)
    setEvent({ ...eventModel, 'eventPersons': _eventPersons })
  }

  /* Update EventPerson */
  const updateEventPerson = (person: EventPersonModel, index) => {
    const _eventPersons = eventModel.eventPersons;
    _eventPersons[index] = person;
    setEvent({ ...eventModel, 'eventPersons': _eventPersons })

  }

  /* Delete EventPerson  */
  const removeNewEventPerson = (index) => {
    let _eventPersons = eventModel.eventPersons;
    _eventPersons.splice(index, 1)
    setEvent({ ...eventModel, 'eventPersons': _eventPersons })
  }

  /* Navigate to Places Screen  */
  const onPressPlaces = () => {
    navigation.navigate("Places", { screen: "Places", params: { 'latlng': eventModel.latlng, 'setLatLng': setLatLng } })
  }

  /* Save Button Press  */
  const onDoneButtonPress = (navigation): void => {
    setDoneButtonClick(true)
    setVisible(true)
    let validation_rules = [
      { title: eventModel.title },
      { description: eventModel.description },
      { required: eventModel.date },
      { required: eventModel.start_time },
      { required: eventModel.end_time },
      { required: eventModel.event_type }
    ];
    if(isAddPersonAvaiable()) validation_rules.push({ required: eventModel.eventPersons });
    
    Validation(validation_rules)
      .then(() => {
        createOrUpdateEvent(eventModel)
          .then((event_id) => {

            /* Upload & Update eventModel cover photo */
            if (eventModel.cover) {
              uploadImage(eventModel.cover, `${event_id}/cover`);
            }

            /* Upload & Update event person photo Url */
            eventModel.eventPersons.forEach(p => {
              if (p.photo) {
                uploadImage(p.photo, `${event_id}/person/${p.uid}`)
                  .catch(() => showToastr('Bir sorun oluştu.', 'error'))
              }
            })


            // Show message
            showToastr(eventModel.uid ? 'Davetiniz güncellendi.' : 'Davetiniz oluşturuldu.', 'success');

            // Clear states
            clearState()

            // Map to fit initial region
            getMapRef().animateToRegion(initialLatLng, 1000);

            // Scrool to first view
            scrollViewRef.current.scrollTo({ x: 0, animated: true });


            setVisible(false)
            // Route to home
            navigation.navigate('Home');

            setDoneButtonClick(false);


          })
      })
      .catch(err => {
        showToastr(err, 'error');
        setDoneButtonClick(false);
        setVisible(false)
      })
  };


  /* On Select Event Type */
  const onSelectEventType = (index) => {
    setEvent({ ...eventModel, 'event_type': EventTypes[index].name })
    setViewIndex(1)
    scrollViewRef.current.scrollTo({ x: 1 * deviceWidth, animated: true });

  };



  /* On Change ScrollView */
  const onChangeScrollView = () => {
    // Close keyboard
    Keyboard.dismiss();
  }

  /* On ScrollView Change Scroll */
  const changeScrollView = (index, is_back = false) => {

    const changedIndex = is_back ? viewIndex - index : viewIndex + index

    if (changedIndex < 0) {
      navigation.goBack();
      return;
    }

    if (changedIndex == 0) {
      scrollViewRef.current.scrollTo({ x: changedIndex * deviceWidth, animated: true });
      return;
    }

    // Validation ScrollView before change
    validateBeforeViewScroll(changedIndex).then(() => {
      setViewIndex(changedIndex)
      scrollViewRef.current.scrollTo({ x: changedIndex * deviceWidth, animated: true });

    }).catch(err => showToastr(err, 'error'))

  };

  /* ScrollView Scrolling End Event */
  const _onMomentumScrollEnd = ({ nativeEvent }: any) => {

    let cord = initialRegion;

    // Pan to region 
    if (route.params.event) {
      cord = {
        latitude: eventModel.latlng.latitude,
        longitude: eventModel.latlng.longitude,
        latitudeDelta: .0009,
        longitudeDelta: .0009
      }
    }

    // set region in maps
    previewMapRef.current.animateToRegion(cord, false);
    getMapRef().animateToRegion(cord, false)

    // Set ScrollView View Index
    const index = Math.round(nativeEvent.contentOffset.x / deviceWidth);
    setViewIndex(index)
  }

  /* Validation before change scroll view .  */
  const validateBeforeViewScroll = (viewIndex_) => {

    let validation_rules = [
      { title: eventModel.title },
      { description: eventModel.description },
    ]

    /* Validate in Category */
    if (viewIndex_ == 1) {
      return Validation(validation_rules)
    }

    if (viewIndex_ == 2) {
      // If event type is wedding. 
      if (eventModel.event_type == EventTypes[0].name) {
        validation_rules.push({ required: eventModel.eventPersons })
      }
    }

    return Validation(validation_rules)

  };

  /* Change Cover Photo */
  const _setCoverPhoto = (uri) => {
    setCoverUri(uri);
    if (uri) setVisibleEditor(true)
  }

  const _removeCoverPhoto = () => {
    setCoverUri('');
    setEvent({ ...eventModel, cover: null })
  }

  /* Clear EventModel State */
  const clearState = () => {
    setEvent({ ...eventModel, ...new EventModel() })
  };

  /* If Wedding or Engagement */
  const isAddPersonAvaiable = () => {
    return eventModel.event_type == EventTypes[0].name || eventModel.event_type == EventTypes[1].name;
  }

  const AddPersonView = (): React.ReactElement => {
    return (
      <View>
        <View style={{ height: 70, alignContent: 'center', backgroundColor: '#f5f7fa' }} onPress={() => personModalRef && personModalRef.current.addNewPerson()}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', flex: 1, alignItems: 'center', alignContent: 'center', alignSelf: 'center' }}>
            <View>
              <Text>DAVETİNİZE YENİ KİŞİ EKLEYİN</Text>
              <Text category='p2'>Davet sahiplerini ve değerli yakınlarınızı ekleyiniz.</Text>
            </View>
          </View>
        </View>
        <PersonInList modalRef={personModalRef} removeEventPerson={removeNewEventPerson} eventPersons={eventModel.eventPersons}></PersonInList>
        <Button style={styles.addPersonButton} accessoryLeft={PlusOutLineIcon} onPress={() => personModalRef && personModalRef.current.addNewPerson()} size='medium' appearance="ghost" status='primary'>
          Ekle
        </Button>
      </View>

    )
  }

  /* Styles */
  const styles = StyleSheet.create({
    eventTypeContainer: {
      flexDirection: "row",
    },
    container: {
      flex: 1,
      justifyContent: "flex-start",
      width: deviceWidth,
      alignItems: "stretch",
      backgroundColor: "#fff",
    },
    headerText: {
      fontSize: 16,
      textAlign: "center",
      margin: 0,
      color: "#666",
      alignSelf: 'center'
    },
    headerTextCenter: {
      marginLeft: 'auto',
      marginRight: 'auto',
    },
    viewInScrollWithoutHeight: {
      width: deviceWidth,
      padding: 16,
      justifyContent: "flex-start",
    },
    viewInScroll: {
      width: deviceWidth,
      height: deviceHeight,
      padding: 16,
      justifyContent: "flex-start",
    },
    typeContainerRow: {
      flexDirection: "row",
      justifyContent: 'center'
    },
    typeColumn: {
      flex: 0.5,
      flexDirection: "column",
      margin: 5,
      justifyContent: 'flex-start',
      alignContent: 'flex-start'
    },
    typeText: {
      textAlignVertical: "center",
      textAlign: 'center',
      marginTop: 5
    },
    typeTextActive: {
      textAlignVertical: "center",
      textAlign: 'center',
      marginTop: 5,
      color: '#fff'
    },
    typeCard: {
      alignContent: 'center',
      height: 120,
      borderTopWidth: 0,
    },
    typeCardActive: {
      alignContent: 'center',
      backgroundColor: '#ee5253',
      height: 120,
      color: '#fff',
      borderTopWidth: 0
    },
    DividerStyle: {
      marginTop: 30,
      marginBottom: 20
    },
    addEventPressable: {
      width: 40,
      height: 40,
      borderRadius: 40,
      bottom: 0,
      backgroundColor: '#EE5253',
      justifyContent: 'center',
      alignSelf: 'flex-end'
    },

  });


  const arrowTexts = {
    0: "DAVET TİPİ",
    1: "DETAYLAR",
    2: "KONUM",
    3: "ÖNİZLEME"
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Üst Buttonlar */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignContent: 'center' }}>
        <Button appearance="ghost" accessoryLeft={ChevronIconLeft} onPress={() => changeScrollView(1, true)} status="basic"> {viewIndex == 0 ? 'ÇIKIŞ' : arrowTexts[viewIndex - 1]}</Button>
        {
          viewIndex < 3 && <Button appearance="ghost" accessoryRight={ChevronIconRight} onPress={() => changeScrollView(1)} status="basic">{arrowTexts[viewIndex + 1]}</Button>
        }
        {viewIndex == 3 && <Button size='large' appearance="ghost" disabled={doneButtonClicked} onPress={() => onDoneButtonPress(navigation)}> Kaydet</Button>}

      </View>

      <ScrollView
        scrollEventThrottle={50}
        horizontal={true}
        pagingEnabled={true}
        scrollEnabled={false}
        onScroll={onChangeScrollView}
        showsHorizontalScrollIndicator={true}
        persistentScrollbar={true}
        keyboardShouldPersistTaps='handled'
        nestedScrollEnabled={true}
        onMomentumScrollEnd={_onMomentumScrollEnd}
        ref={scrollViewRef}
        indicatorStyle={"black"}
      >
        {/* Categories */}
        <View style={styles.viewInScroll}>
          <Text style={{ textAlign: 'center', marginBottom: 10 }} category='h5'>ORGANİZASYON TÜRÜ</Text>
          <View style={styles.typeContainerRow}>
            <View style={styles.typeColumn}>
              <Card onPress={() => onSelectEventType(0)} status='danger' style={eventModel.event_type == EventTypes[0].name ? styles.typeCardActive : styles.typeCard}>
                <WeddingSvgIcon alignSelf={'center'} fill={eventModel.event_type != EventTypes[0].name ? '#666' : '#fff'} width={50} height={50}></WeddingSvgIcon>
                <Text style={eventModel.event_type != EventTypes[0].name ? styles.typeText : styles.typeTextActive}>DÜĞÜN</Text>
              </Card>
            </View>
            <View style={styles.typeColumn}>
              <Card status='danger' onPress={() => onSelectEventType(3)} style={eventModel.event_type == EventTypes[3].name ? styles.typeCardActive : styles.typeCard}>
                <BirthDaySvgIcon alignSelf={'center'} fill={eventModel.event_type != EventTypes[3].name ? '#666' : '#fff'} width={50} height={50}></BirthDaySvgIcon>
                <Text style={eventModel.event_type != EventTypes[3].name ? styles.typeText : styles.typeTextActive}>DOĞUM GÜNÜ</Text>
              </Card>
            </View>
          </View>
          <View style={styles.typeContainerRow}>
            <View style={styles.typeColumn}>
              <Card status='danger' onPress={() => onSelectEventType(2)} style={eventModel.event_type == EventTypes[2].name ? styles.typeCardActive : styles.typeCard}>
                <JobInvitationSvgIcon alignSelf={'center'} fill={eventModel.event_type != EventTypes[2].name ? '#666' : '#fff'} width={50} height={50}></JobInvitationSvgIcon>
                <Text style={eventModel.event_type != EventTypes[2].name ? styles.typeText : styles.typeTextActive}>AÇILIŞ</Text>
              </Card>
            </View>
            <View style={styles.typeColumn}>
              <Card status='danger' onPress={() => onSelectEventType(1)} style={eventModel.event_type == EventTypes[1].name ? styles.typeCardActive : styles.typeCard}>
                <EngagementSvgIcon alignSelf={'center'} fill={eventModel.event_type != EventTypes[1].name ? '#666' : '#fff'} width={50} height={50}></EngagementSvgIcon>
                <Text style={eventModel.event_type != EventTypes[1].name ? styles.typeText : styles.typeTextActive}>NİŞAN</Text>
              </Card>
            </View>
          </View>

          <View style={styles.typeContainerRow}>
            <View style={styles.typeColumn}>
              <Card status='danger' onPress={() => onSelectEventType(4)} style={eventModel.event_type == EventTypes[4].name ? styles.typeCardActive : styles.typeCard}>
                <EventSvgIcon alignSelf={'center'} fill={eventModel.event_type != EventTypes[4].name ? '#666' : '#fff'} width={50} height={50}></EventSvgIcon>
                <Text style={eventModel.event_type != EventTypes[4].name ? styles.typeText : styles.typeTextActive}>ETKİNLİK</Text>
              </Card>
            </View>
            <View style={styles.typeColumn}>
              <Card status='danger' onPress={() => onSelectEventType(5)} style={eventModel.event_type == EventTypes[5].name ? styles.typeCardActive : styles.typeCard}>
                <EntertainmentSvgIcon alignSelf={'center'} fill={eventModel.event_type != EventTypes[5].name ? '#666' : '#fff'} width={50} height={50}></EntertainmentSvgIcon>
                <Text style={eventModel.event_type != EventTypes[5].name ? styles.typeText : styles.typeTextActive}>EĞLENCE</Text>
              </Card>
            </View>
          </View>


          <View style={styles.typeContainerRow}>
            <View style={[styles.typeColumn, { flex: 1 }]}>
              <Card status='danger' onPress={() => onSelectEventType(6)} style={eventModel.event_type == EventTypes[6].name ? styles.typeCardActive : styles.typeCard}>
                <OtherTypeSvgIcon alignSelf={'center'} fill={eventModel.event_type != EventTypes[6].name ? '#666' : '#fff'} width={50} height={50}></OtherTypeSvgIcon>
                <Text style={eventModel.event_type != EventTypes[6].name ? styles.typeText : styles.typeTextActive}>DİĞER</Text>
              </Card>
            </View>
          </View>

        </View>

        {/* Information */}
        <ScrollView
        >
          <View>
            <EventCoverPhoto setCoverPhoto={_setCoverPhoto} removeCoverPhoto={_removeCoverPhoto} eventModel={eventModel}></EventCoverPhoto>
          </View>
          <View style={[styles.viewInScrollWithoutHeight, { flex: .5 }]}>

            <TextField
              label={"BAŞLIK"}
              validate={'required'}
              placeholder={'Başlık'}
              val={eventModel.title}
              value={eventModel.title}
              onChangeText={value => setEvent({ ...eventModel, 'title': value })}
              autoCapitalize={'words'} />

            <TextField
              label={"AÇIKLAMA"}
              multiline={true}
              textStyle={{ minHeight: 120, paddingTop: 0, paddingBottom: 0, textAlignVertical: "top" }}
              style={{ paddingTop: 0, paddingBottom: 0, textAlignVertical: "top" }}
              validate={'required'}
              val={eventModel.description}
              autoCapitalize={'none'}
              value={eventModel.description}
              placeholder={'Organizasyon detayındaki görünmesini istediğiniz açıklama metni'}
              onChangeText={value => setEvent({ ...eventModel, 'description': value })}
            />

            <View style={{ flexDirection: 'row', marginTop: 20 }}>
              <View style={{ flex: 1 }}>
                <Pressable onPress={() => showDatepicker('date')} style={({ pressed }) => [{ opacity: pressed ? .7 : 1 }]}>
                  <View>
                    <Text category="p2" appearance="hint" >Organizasyon Tarihi</Text>
                  </View>
                  <View style={{ flexDirection: 'row' }}>
                    <View style={{ flex: 1 }}>
                      <Text appearance="hint" category="h6">{formatDate(eventModel.date)}</Text>
                    </View>
                    <View>
                      <CalendarOutlineIcon fill={'#ee5253'} width={30} height={30}></CalendarOutlineIcon>
                    </View>
                  </View>
                </Pressable>
              </View>
            </View>

            <View style={{ flexDirection: 'row', marginTop: 20 }}>
              <View style={{ flex: 1 }}>
                <Pressable onPress={() => showTimepicker('start_time')} style={({ pressed }) => [{ opacity: pressed ? .7 : 1 }]}>
                  <View>
                    <Text category="p2" appearance="hint" >Başlangıç Saati</Text>
                  </View>
                  <View style={{ flexDirection: 'row' }}>
                    <View style={{ flex: 1 }}>
                      <Text appearance="hint" category="h6">{formatDate(eventModel.start_time, false)}</Text>
                    </View>
                    <View>
                      <ClockOutlineIcon fill={'#ee5253'} width={30} height={30}></ClockOutlineIcon>
                    </View>
                  </View>
                </Pressable>
              </View>
            </View>


            <View style={{ flexDirection: 'row', marginTop: 20 }}>
              <View style={{ flex: 1 }}>
                <Pressable onPress={() => showTimepicker('end_time')} style={({ pressed }) => [{ opacity: pressed ? .7 : 1 }]}>
                  <View>
                    <Text category="p2" appearance="hint" >Bitiş Saati</Text>
                  </View>
                  <View style={{ flexDirection: 'row' }}>
                    <View style={{ flex: 1 }}>
                      <Text appearance="hint" category="h6">{formatDate(eventModel.end_time, false)}</Text>
                    </View>
                    <View>
                      <ClockOutlineIcon fill={'#ee5253'} width={30} height={30}></ClockOutlineIcon>
                    </View>
                  </View>
                </Pressable>
              </View>
            </View>


            {(Platform.OS == 'android' && showDateDialog) && <DateTimePicker
              testID="dateTimePicker"
              value={dateValue}
              mode={mode}
              is24Hour={true}
              display='spinner'
              onChange={onChangePickerValue}
            />}

            {Platform.OS == 'ios' && <Modal
              coverScreen={true}
              isVisible={showDateDialog}
              backdropColor={'#fff'}
              backdropOpacity={.9}
              onSwipeComplete={() => setDateDialog(false)}
              style={{ justifyContent: 'flex-end', margin: 0 }}
              onBackButtonPress={() => setDateDialog(false)}
            >
              <DateTimePicker
                testID="dateTimePicker"
                value={dateValue}
                mode={mode}
                is24Hour={true}
                display='spinner'
                onChange={onChangePickerValue}
              />
              <Button onPress={() => setDateDialog(false)} size='medium' appearance="ghost" status='primary'>
                TAMAM
              </Button>
            </Modal>}

            <Divider style={styles.DividerStyle}></Divider>

            {isAddPersonAvaiable() && <AddPersonView/>}

            <EventPersonModal setUri={setUri} addEventPersonPress={addNewEventPerson} updateEventPerson={updateEventPerson} eventPersons={eventModel.eventPersons} ref={personModalRef} eventType={eventModel.event_type} show={false} ></EventPersonModal>
          </View>
        </ScrollView>

        {/* Location */}
        <View style={styles.viewInScroll}>
          <View style={{ flex: 1 }}>
            <Gmap marker={eventModel.latlng} onPressPlaces={onPressPlaces} setLatLng={setLatLng} height={Dimensions.get('window').height}></Gmap>
          </View>
        </View>

        {/* Preview */}
        <ScrollView style={{ marginBottom: 0 }}>
          <View style={[styles.viewInScroll, { padding: 0 }]}>
            <View style={{ height: Dimensions.get('window').height / 3.5, justifyContent: 'flex-start' }}>
              <MapView style={{ width: Dimensions.get('window').width, height: Dimensions.get('window').height / 3.5 }}
                pitchEnabled={false}
                rotateEnabled={false}
                scrollEnabled={false}
                zoomEnabled={false}
                ref={previewMapRef}
                initialRegion={initialRegion}
              >
                {eventModel.latlng && <Marker draggable={false} coordinate={eventModel.latlng} />}
              </MapView>
            </View>
            <View style={{ padding: 16 }}>
              <Text category="h5">
                {eventModel.title}
              </Text>

              <Text category='p2' style={{ marginTop: 20 }}>{eventModel.description}</Text>

              <InfoLabel
                hint='Tip'
                style={{ padding: 16 }}
                value={eventModel.event_type}
              />

              <InfoLabel
                hint='Tarih'
                style={{ padding: 16 }}
                value={formatDate(eventModel.date)}
              />

              <InfoLabel
                hint='Başlangıç Saati'
                style={{ padding: 16 }}
                value={formatDate(eventModel.start_time, false)}
              />

              <InfoLabel
                hint='Bitiş Saati'
                style={{ padding: 16 }}
                value={formatDate(eventModel.end_time, false)}
              />
              {isAddPersonAvaiable()  &&  <Text style={{ padding: 16 }} category="h5">DAVET SAHİBİ ve YAKINLARI</Text>}
           
              {eventModel.eventPersons.length == 0 && <Text style={{ padding: 16 }} category="p1">Henüz bir kayıt bulunmamakta.</Text>}
              <PersonInList disableEdit={true} eventPersons={eventModel.eventPersons}></PersonInList>
            </View>
          </View>
        </ScrollView>

      </ScrollView>

      {isVisibleEditor && <ImageManipulation uri={coverUri} showDescription={false} setUri={setCoverUri} isVisible={isVisibleEditor}
        onSelection={(e) => {
          let evt = eventModel;
          evt.cover = e;
          setEvent(evt)
          setVisibleEditor(false);
        }}
        onToggle={() => setVisibleEditor(!isVisibleEditor)}></ImageManipulation>}
    </SafeAreaView>

  );

}
