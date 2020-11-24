import React from "react";
import {
  ScrollView,
  View,
  StyleSheet,
  Dimensions,
  Animated,
  Platform,
  TouchableOpacity,
} from "react-native";
import {
  Button,
  Card,
  Divider,
  Text,
} from "@ui-kitten/components";
import { PersonInList } from './components/event-person-list';
import MapView, { Marker } from 'react-native-maps';
import DateTimePicker from '@react-native-community/datetimepicker';
import LoaderContext from "../../components/loader-context";
import { TextField } from "../../components/textfield";
import { Validation } from "../../components/validation";
import { showToastr } from "../../services/toastr";
import { EventTypes } from "../../model/event-types";
import { BirthDaySvgIcon, WeddingSvgIcon, JobInvitationSvgIcon, EngagementSvgIcon, LeftBackButton, ArrowForwardIconOutline, PlusOutLineIcon } from '../../components/icons';
import Gmap, { getMapRef, initialLatLng } from '../../components/map-component';
import { EventPersonModel } from '../../model/event-person-model';
import EventPersonModal from './components/event-person-modal';
import {EventModel} from '../../model/event-model'
import {InfoLabel} from '../../components/info-label.component';
import EventService from '../../services/events';
import {Storage} from '../../services/storage';
import * as firebase from 'firebase'
import EventCoverPhoto from './components/event-cover-photo'

const deviceWidth = Dimensions.get("window").width;
const deviceHeight = Dimensions.get("window").height;
let previewMapRef = React.createRef();
let personModalRef = React.createRef();
let coverPhotoRef = React.createRef();
const eventsServ = new EventService();
const storageServ = new Storage();

export default class CreateEvent extends React.Component {
  
  /* Global Loading Context */
  static contextType = LoaderContext;
  


  constructor(props, context) {
    super(props);

    this.state = {
      mode: 'date',
      showDateDialog: false,
      key: '',
      date_value: new Date(),
      viewIndex: 0,
      eventModel: new EventModel()
    };
    // props.navigation.addListener('focus', e => { 
    //   this.context.setVisible({visible: false});
    // })

  }

  componentDidMount() {
    this.context.setVisible({visible: false});
  }
  /* Container ScrollView Ref*/
  scrollViewRef = React.createRef();

  /* On Datepicker Change Value */
  onChangePickerValue = (event, selectedDate) => {
    
    this.setState({ 'showDateDialog': Platform.OS === 'ios' })

    if (!selectedDate) return;

    if (this.state.key == 'start_time') {
      const currentDate = selectedDate || this.state.eventModel.start_time;
      if (currentDate) this.setState({eventModel: {...this.state.eventModel, start_time: currentDate} })
    }
    if (this.state.key == 'end_time') {
      const currentDate = selectedDate || this.state.eventModel.end_time;
      if (currentDate) this.setState({eventModel: {...this.state.eventModel, end_time: currentDate}})
    }
    if (this.state.key == 'date') {
      const currentDate = selectedDate || this.state.eventModel.date;
      if (currentDate) this.setState({ eventModel: { ...this.state.eventModel, date: currentDate} });
    }

  };

  /* Event Date Format String */
  formatDate = (date, is_date = true) => {
    var day = String(date.getDate()).padStart(2, '0');
    var month = String(date.getMonth()).padStart(2, '0');
    var year = String(date.getFullYear());
    var formattedDate = day + "." + month + "." + year;
    return is_date ? formattedDate : date.toLocaleTimeString("tr").slice(0, 5).split(":").join(":")
  }

  /* Datepicker'ın currentMode parametresine bağlı olarak gösterir */
  showMode = (currentMode) => {
    this.setState({ 'showDateDialog': true })
    this.setState({ 'mode': currentMode })
  };
  /* Tarih modunda datepicker'ı gösterir */
  showDatepicker = (key) => {
    this.setState({ 'date_value': new Date(this.state.eventModel.date) })
    this.setState({ 'key': key })
    this.showMode('date');
  };
  /* Saat modunda datepicker'ı gösterir */
  showTimepicker = (key) => {
    this.setState({ 'date_value': new Date(this.state.eventModel[key]) })
    this.setState({ 'key': key })
    this.showMode('time');
  };

  /* Change Coordinates*/
  setLatLng = (latlng) => {
    if (!latlng) return;

    const _latlng = {
      latitude: latlng.nativeEvent ? latlng.nativeEvent.coordinate.latitude : latlng.lat,
      longitude: latlng.nativeEvent ? latlng.nativeEvent.coordinate.longitude : latlng.lng,
      latitudeDelta: 7,
      longitudeDelta: 7
    }
    this.setState({ eventModel: {...this.state.eventModel, 'latlng': _latlng}});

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
    previewMapRef.animateToRegion(previewRegion, 1000);
    getMapRef().animateToRegion(region, 1000)
  }

  /* Add EventPerson */
  addNewEventPerson = (person: EventPersonModel) => {
    let _eventPersons = this.state.eventModel.eventPersons;
    _eventPersons.push(person)
    this.setState({ eventModel: {...this.state.eventModel,  'eventPersons': _eventPersons} })
  }

  /* Update EventPerson */
  updateEventPerson = (person: EventPersonModel, index) => {
    const _eventPersons = this.state.eventModel.eventPersons;
    _eventPersons[index] = person;
    this.setState({ eventModel: {...this.state.eventModel,  'eventPersons': _eventPersons} })
    
  }

  /* Delete EventPerson  */
  removeNewEventPerson = (index) => {
    let _eventPersons = this.state.eventModel.eventPersons;
    _eventPersons.splice(index, 1)
    this.setState({ eventModel: {...this.state.eventModel,  'eventPersons': _eventPersons} })
  }

  /* Navigate to Places Screen  */
  onPressPlaces = () => {
    this.props.navigation.navigate("Places", { screen: "Places", params: { latlng: this.state.eventModel.latlng, setLatLng: this.setLatLng } })
  }

  /* Save Button Press  */
  onDoneButtonPress = (navigation): void => {
    this.context.setVisible({ visible: true })
    Validation([
      { title: this.state.eventModel.title },
      { description: this.state.eventModel.description },
      { required: this.state.eventModel.date },
      { required: this.state.eventModel.start_time },
      { required: this.state.eventModel.end_time },
      { required: this.state.eventModel.event_type },
      { required: this.state.eventModel.eventPersons }
    ])
      .then(() => {
        eventsServ.createEvent(this.state.eventModel)
        .then((event_id) => {
          // Create event ref
          let ref_ = firebase.firestore().collection('events').doc(event_id);

          /* Upload & Update eventModel cover photo */
          if(this.state.eventModel.cover) {
            storageServ.uploadImage(this.state.eventModel.cover, `${event_id}/cover`)
            .then(r => {
              r.ref.getDownloadURL().then(url_ => {
                ref_.update({
                  'cover': url_
                });
              })
            })
          }
          
          /* Upload & Update event person photo Url */
          this.state.eventModel.eventPersons.forEach(p => {
            if(p.photo) {
              storageServ.uploadImage(p.photo, `${event_id}/person`)
              .then(r => {
                r.ref.getDownloadURL().then(url_ => {
                  // Delete array firestore
                  ref_.update({
                    'eventPersons': firebase.firestore.FieldValue.delete()
                  }).then(() => {
                    // Add eventPerson with full photo url
                    ref_.update({
                      'eventPersons': firebase.firestore.FieldValue.arrayUnion(...[{
                        firstName: p.firstName,
                        lastName: p.lastName,
                        photo: url_,
                        relative: p.relative
                      }])
                    })
                  })
                })
              })
            }
          })

          // Hide spinner
          this.context.setVisible({ visible: false });

          // Show message
          showToastr('Davetiniz oluşturuldu.', 'success');

          // Clear states
          this.clearState()
        
          // Map to fit initial region
          getMapRef().animateToRegion(initialLatLng, 1000);
          
          // Scrool to first view
          this.scrollViewRef.current.scrollTo({ x: 0, animated: true });
          
          // Remove cover photo
          coverPhotoRef._onChangeCoverState('');

          // Route to home
          navigation.navigate('Home');
       
        })  
      })
      .catch(err => {
        showToastr(err, 'error');
        this.context.setVisible({ visible: false });
      })
  };

  /* On Select Event Type */
  onSelectEventType = (index) => {
    this.setState({eventModel: { ...this.state.eventModel, 'event_type': EventTypes[index].name} })

    setTimeout(() => {
      this.setState({ 'viewIndex': 1 })
      this.scrollViewRef.current.scrollTo({ x: 1 * deviceWidth, animated: true });
    }, 250)

  };

  /* On ScrollView Change Scroll */
  onScrollChange = (index, is_back = false) => {
    const changedIndex = is_back ? this.state.viewIndex - index : this.state.viewIndex + index

    if (changedIndex < 0) this.props.navigation.goBack();

    if (changedIndex < 0 || changedIndex >= 4) {
      return;
    }
    this.setState({ 'viewIndex': changedIndex })
    this.scrollViewRef.current.scrollTo({ x: changedIndex * deviceWidth, animated: true });
  };

  /* ScrollView Scrolling End Event */
  _onMomentumScrollEnd = ({ nativeEvent }: any) => {
    // Set ScrollView View Index
    const index = Math.round(nativeEvent.contentOffset.x / deviceWidth);
    this.setState({ 'viewIndex': index });
  }

  /* Change Cover Photo */
  setCoverPhoto = (uri) => {
    this.setState({eventModel: {...this.state.eventModel, cover: uri }})
  }

  /* Clear EventModel State */
  clearState = () => {
    this.setState({eventModel: {...this.state.eventModel, ...new EventModel() }})
    //this.setState({...{eventModel: new EventModel()}});

  };

  render() {
    return (
      <View style={styles.container}>
        {/* Üst Buttonlar */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignContent: 'center' }}>
          <Button
            appearance="ghost"
            accessoryLeft={LeftBackButton}
            onPress={() => this.onScrollChange(1, true)}
            status="basic">
          </Button>
          {
            this.state.viewIndex < 3 && <Button
            appearance="ghost"
            accessoryRight={ArrowForwardIconOutline}
            onPress={() => this.onScrollChange(1)}
            status="basic">
          </Button>
          }
           
        </View>

        <Animated.ScrollView
          keyboardShouldPersistTaps='always'
          horizontal={true}
          pagingEnabled={true}
          showsHorizontalScrollIndicator={true}
          contentContainerStyle={{}}
          persistentScrollbar={true}
          onMomentumScrollEnd={this._onMomentumScrollEnd}
          ref={this.scrollViewRef}
          indicatorStyle={"black"}
        >
          {/* Categories */}
          <View style={styles.viewInScroll}>
          <Text style={{textAlign:'center', marginBottom:10}} category='h5'>ORGANİZASYON TÜRÜ</Text>
            <View style={styles.typeContainerRow}>
              <View style={styles.typeColumn}>
                <Card onPress={() => this.onSelectEventType(0)} status='danger' style={this.state.eventModel.event_type == EventTypes[0].name ? styles.typeCardActive : styles.typeCard}>
                  <WeddingSvgIcon alignSelf={'center'} fill={this.state.eventModel.event_type != EventTypes[0].name ? '#666' : '#fff'} width={50} height={50}></WeddingSvgIcon>
                  <Text style={this.state.eventModel.event_type != EventTypes[0].name ? styles.typeText : styles.typeTextActive}>DÜĞÜN</Text>
                </Card>
              </View>
              <View style={styles.typeColumn}>
                <Card status='danger' onPress={() => this.onSelectEventType(3)} style={this.state.eventModel.event_type == EventTypes[3].name ? styles.typeCardActive : styles.typeCard}>
                  <BirthDaySvgIcon alignSelf={'center'} fill={this.state.eventModel.event_type != EventTypes[3].name ? '#666' : '#fff'} width={50} height={50}></BirthDaySvgIcon>
                  <Text style={this.state.eventModel.event_type != EventTypes[3].name ? styles.typeText : styles.typeTextActive}>DOĞUM GÜNÜ</Text>
                </Card>
              </View>
            </View>
            <View style={styles.typeContainerRow}>
              <View style={styles.typeColumn}>
                <Card status='danger' onPress={() => this.onSelectEventType(2)}  style={this.state.eventModel.event_type == EventTypes[2].name ? styles.typeCardActive : styles.typeCard}>
                  <JobInvitationSvgIcon alignSelf={'center'} fill={this.state.eventModel.event_type != EventTypes[2].name ? '#666' : '#fff'} width={50} height={50}></JobInvitationSvgIcon>
                  <Text style={this.state.eventModel.event_type != EventTypes[2].name ? styles.typeText : styles.typeTextActive}>AÇILIŞ</Text>
                </Card>
              </View>
              <View style={styles.typeColumn}>
                <Card status='danger' onPress={() => this.onSelectEventType(1)} style={this.state.eventModel.event_type == EventTypes[1].name ? styles.typeCardActive : styles.typeCard}>
                  <EngagementSvgIcon alignSelf={'center'} fill={this.state.eventModel.event_type != EventTypes[1].name ? '#666' : '#fff'} width={50} height={50}></EngagementSvgIcon>
                  <Text style={this.state.eventModel.event_type != EventTypes[1].name ? styles.typeText : styles.typeTextActive}>NİŞAN</Text>
                </Card>
              </View>
            </View>
          </View>

          {/* Information */}
          <ScrollView>
            <View>
            <EventCoverPhoto ref={(ref) => coverPhotoRef = ref} setCoverPhoto={this.setCoverPhoto} eventModel={this.state.eventModel}></EventCoverPhoto>
            </View>
            <View style={[styles.viewInScrollWithoutHeight, { flex: .5 }]}>

              <TextField
                label={"BAŞLIK"}
                validate={'required'}
                placeholder={'Başlık'}
                val={this.state.eventModel.title}
                value={this.state.eventModel.title}
                onChangeText={value => this.setState({eventModel: { ...this.state.eventModel, 'title': value} })}
                autoCapitalize={'words'} />

              <TextField
                label={"AÇIKLAMA"}
                multiline={true}
                textStyle={{ minHeight: 120 }}
                style={{ paddingTop: 0, paddingBottom: 0, textAlignVertical: "top", alignItem: 'top' }}
                validate={'required'}
                val={this.state.eventModel.description}
                value={this.state.eventModel.description}
                placeholder={'Organizasyon detayındaki görünmesini istediğiniz açıklama metni'}
                onChangeText={value => this.setState({eventModel: { ...this.state.eventModel, 'description': value }})}
                autoCapitalize={'words'} />

              <TouchableOpacity onPress={() => this.showDatepicker('date')} activeOpacity={1}>
                <TextField
                  label={"Organizasyon Tarihi"}
                  validate={'required'}
                  placeholder={'../../....'}
                  val={this.state.eventModel.date}
                  value={this.formatDate(this.state.eventModel.date)}
                  disabled={true}
                  autoCapitalize={'words'} />
              </TouchableOpacity>

              <TouchableOpacity onPress={() => this.showTimepicker('start_time')} activeOpacity={1}>
                <TextField
                  label={"Başlangıç Saati"}
                  validate={'required'}
                  placeholder={'../../....'}
                  val={this.state.eventModel.start_time}
                  value={this.formatDate(this.state.eventModel.start_time, false)}
                  disabled={true}
                  autoCapitalize={'words'} />
              </TouchableOpacity>

              <TouchableOpacity onPress={() => this.showTimepicker('end_time')} activeOpacity={1}>
                <TextField
                  label={"Bitiş Saati"}
                  validate={'required'}
                  placeholder={'../../....'}
                  disabled={true}
                  val={this.state.eventModel.end_time}
                  value={this.formatDate(this.state.eventModel.end_time, false)}
                  autoCapitalize={'words'} />
              </TouchableOpacity>

              {this.state.showDateDialog && (
                <DateTimePicker
                  testID="dateTimePicker"
                  value={this.state.date_value}
                  mode={this.state.mode}
                  is24Hour={true}
                  display='spinner'
                  onChange={this.onChangePickerValue}
                />
              )}

              <View style={{ padding: 0 }}>
                <Divider style={styles.DividerStyle}></Divider>
                <Text category='p2'>
                  Gelin, Damat ve yakınlarını davetinize ekleyebilirsiniz. Eklediğiniz kişiler, katılımcılarınız tarafından görüntülenebilir.
              </Text>

                <Button style={styles.addPersonButton} accessoryLeft={PlusOutLineIcon} onPress={personModalRef?.addNewPerson} appearance='filled' size='small' status='primary'>
                  Davet Sahibi veya Yakını Ekle
                </Button>
              </View>

              <PersonInList modalRef={personModalRef} removeEventPerson={this.removeNewEventPerson} eventPersons={this.state.eventModel.eventPersons}></PersonInList>
              <EventPersonModal addEventPersonPress={this.addNewEventPerson} updateEventPerson={this.updateEventPerson} eventPersons={this.state.eventModel.eventPersons} ref={(ref) => { personModalRef = ref }} show={false} ></EventPersonModal>
            </View>
          </ScrollView>

          {/* Location */}
          <View style={styles.viewInScroll}>
            <View style={{ flex: 1 }}>
              <Gmap ref={(ref) => { mapRef = ref }} marker={this.state.eventModel.latlng} onPressPlaces={this.onPressPlaces} setLatLng={this.setLatLng} height={Dimensions.get('window').height} props={this.props}></Gmap>
            </View>
          </View>

          {/* Preview */}
          <View style={[styles.viewInScroll, { padding: 0 }]}>
            <View style={{ height: Dimensions.get('window').height / 3.5, justifyContent: 'flex-start' }}>
              <MapView style={{ width: Dimensions.get('window').width, height: Dimensions.get('window').height / 3.5 }}
                pitchEnabled={false}
                rotateEnabled={false}
                scrollEnabled={false}
                zoomEnabled={false}
                ref={(ref) => { previewMapRef = ref }}
                initialRegion={{
                  latitude: 39.030310,
                  longitude: 33.676938,
                  latitudeDelta: 7,
                  longitudeDelta: 7,
                }}
              >
                {this.state.eventModel.latlng && <Marker draggable={false} coordinate={this.state.eventModel.latlng} />}
              </MapView>
            </View>
            <ScrollView style={{ flex: .8, marginBottom: 0 }}>

              <View style={{ padding: 16 }}>

                <Text category="h5">
                  {this.state.eventModel.title}
                </Text>

                <Text category='p2' style={{ marginTop: 20 }}>{this.state.eventModel.description}</Text>

                <InfoLabel
                  hint='Tip'
                  style={{ padding: 16 }}
                  value={this.state.eventModel.event_type}
                />

                <InfoLabel
                  hint='Tarih'
                  style={{ padding: 16 }}
                  value={this.formatDate(this.state.eventModel.date)}
                />

                <InfoLabel
                  hint='Başlangıç Saati'
                  style={{ padding: 16 }}
                  value={this.formatDate(this.state.eventModel.start_time, false)}
                />

                <InfoLabel
                  hint='Bitiş Saati'
                  style={{ padding: 16 }}
                  value={this.formatDate(this.state.eventModel.end_time, false)}
                />
                <Text style={{ padding: 16 }} category="h5">DAVET SAHİBİ ve YAKINLARI</Text>
                {this.state.eventModel.eventPersons.length == 0 && <Text style={{ padding: 16 }} category="p1">Henüz bir kayıt bulunmamakta.</Text>}
                <PersonInList disableEdit={true} eventPersons={this.state.eventModel.eventPersons}></PersonInList>
              </View>
            </ScrollView>
            <View style={{ flex: .2, bottom: 0 }}>
              <Button onPress={() => this.onDoneButtonPress(this.props.navigation)}>TAMAM</Button>
            </View>
          </View>
        </Animated.ScrollView>
      </View>
    );
  }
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
  addPersonButton: {
    marginTop: 15,
  }

});
