import React from "react";
import {
  ScrollView,
  View,
  StyleSheet,
  Text,
  Dimensions,
  Animated,
  Platform,
  TouchableOpacity
} from "react-native";
import {
  Button,
  Card,
  Layout
} from "@ui-kitten/components";

import DateTimePicker from '@react-native-community/datetimepicker';
import LoaderContext from "../../components/loader-context";
import { TextField } from "../../components/textfield";
import { Validation } from "../../components/validation";
import { showToastr } from "../../services/toastr";
import { KeyboardView } from "../../components/keyboard-view";
import { EventTypes } from "../../model/event-types";
import {BirthDaySvgIcon, WeddingSvgIcon, JobInvitationSvgIcon, EngagementSvgIcon, LeftBackButton, ArrowForwardIconOutline } from '../../components/icons';
import {Gmap} from '../../components/map-component';


const deviceWidth = Dimensions.get("window").width;
const deviceHeight = Dimensions.get("window").height;

export default class CreateEvent extends React.Component {

  static contextType = LoaderContext;

  constructor(props) {
    super(props);
    // this.context.setVisible({ visible: true });
    this.state = {
      selectedType: '',
      mode: 'date',
      date: new Date(),
      start_time: new Date(),
      end_time:  new Date(),
      showDateDialog: false,
      key: '',
      date_value: new Date(),
      viewIndex: 0,
      viewIndexHeader:['ORGANİZASYON TÜRÜ', 'DETAYLAR', 'KONUM', 'ÖNİZLEME']
    };
  }
  /* ScrollView'ın referans ederek başka bir event içinde slide yapabilmeyi sağlayan referans değişkenidir */
  scrollViewRef = React.createRef();

  /* Datepicker'dan bir değer seçildiğinde çalışır. */
  onChangePickerValue = (event, selectedDate) => {
  
    this.setState({'showDateDialog': Platform.OS === 'ios'})
    
    if(!selectedDate) return;
    
    if(this.state.key == 'start_time') {
      const currentDate = selectedDate || this.state.start_time;
      this.setState({'start_time': currentDate })
    }
    if(this.state.key == 'end_time') {
      const currentDate = selectedDate || this.state.end_time;
      this.setState({'end_time':  currentDate})
    }
    if(this.state.key == 'date') {
      const currentDate = selectedDate || this.state.date;
      if(currentDate) this.setState({'date': currentDate})
    }

  };

  /* Organizasyon tarihi, başlangıç ve bitiş saatlerini formatlar. */
  formatDate = (date, is_date = true) => {
    return is_date ? date.toLocaleDateString("tr").split("/")[0] : date.toLocaleTimeString("tr").slice(0,5).split(":").join(":")
  }
  /* Datepicker'ın currentMode parametresine bağlı olarak gösterir */
  showMode = (currentMode) => {
    this.setState({'showDateDialog': true})
    this.setState({'mode':currentMode})
  };
  /* Tarih modunda datepicker'ı gösterir */
   showDatepicker = (key) => {
    this.setState({'date_value': new Date(this.state.date)})
    this.setState({'key':key})
    this.showMode('date');
  };
  /* Saat modunda datepicker'ı gösterir */
  showTimepicker = (key) => {
     this.setState({'date_value': new Date(this.state[key])})
     this.setState({'key':key})
     this.showMode('time');
  
  };
  
  onSelect = (index) => {
    this.setState({ selectedType: EventTypes[index].name });
    console.log(this.state.selectedType)
  };

  

  componentDidMount() {
    this.context.setVisible({ visible: false });
  }

  onScrollChange = (index, is_back = false) => {

    const changedIndex = is_back ? this.state.viewIndex - index : this.state.viewIndex + index
    
    console.log(changedIndex);

    

    if(changedIndex < 0 ) this.props.navigation.goBack();

    if(changedIndex < 0  || changedIndex >= 4) {
      return;
    }
    this.setState({'viewIndex': changedIndex})
    this.scrollViewRef.current
      .getNode()
      .scrollTo({ x: changedIndex * deviceWidth, animated: true });
  };

  _onMomentumScrollEnd = ({ nativeEvent }: any) => {
    // page index 
    const index = Math.round(nativeEvent.contentOffset.x / deviceWidth);
    this.setState({'viewIndex': index});
  }
  render() {
    return (
  
      <View style={styles.container}>
          {/* En Alt Butonlar */}
          <View style={{flexDirection:'row', justifyContent:'space-between'}}>
          <Button
            appearance="ghost"
            accessoryLeft={LeftBackButton}
            onPress={() => this.onScrollChange(1, true)}
            status="basic">
              
          </Button>
          <Text style={{alignSelf:'center'}}>{this.state.viewIndexHeader[this.state.viewIndex]}</Text>
          <Button
            appearance="ghost"
            accessoryRight={ArrowForwardIconOutline}
            onPress={() => this.onScrollChange(1)}
            status="basic"> 
          </Button>
        </View>
        <Animated.ScrollView
          horizontal={true}
          pagingEnabled={true}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{}}
          persistentScrollbar={true}
          onMomentumScrollEnd={this._onMomentumScrollEnd}
          ref={this.scrollViewRef}
          indicatorStyle={"black"}
        >
          <View style={styles.viewInScroll}>
              <View style={styles.typeContainerRow}>
                  <View style={styles.typeColumn}>
                    <Card onPress={() => this.onSelect(0)}  status='basic' style={this.state.selectedType == EventTypes[0].name ? styles.typeCardActive : styles.typeCard}>
                    <WeddingSvgIcon alignSelf={'center'} fill={this.state.selectedType != EventTypes[0].name ? '#666' : '#fff'} width={50} height={50}></WeddingSvgIcon>
                      <Text style={this.state.selectedType != EventTypes[0].name ? styles.typeText: styles.typeTextActive}>DÜĞÜN</Text>
                    </Card>
                  </View>
                  <View style={styles.typeColumn}>
                    <Card  status='basic' onPress={() => this.onSelect(3)} status='basic' style={this.state.selectedType == EventTypes[3].name ? styles.typeCardActive : styles.typeCard}>
                      <BirthDaySvgIcon alignSelf={'center'} fill={this.state.selectedType != EventTypes[3].name ? '#666' : '#fff'} width={50} height={50}></BirthDaySvgIcon>
                      <Text style={this.state.selectedType != EventTypes[3].name ? styles.typeText: styles.typeTextActive}>DOĞUM GÜNÜ</Text>
                    </Card>
                  </View>
                </View>
              <View style={styles.typeContainerRow}>
                <View style={styles.typeColumn}>
                  <Card status='basic'  onPress={() => this.onSelect(2)} status='basic' style={this.state.selectedType == EventTypes[2].name ? styles.typeCardActive : styles.typeCard}>
                      <JobInvitationSvgIcon alignSelf={'center'} fill={this.state.selectedType != EventTypes[2].name ? '#666' : '#fff'} width={50} height={50}></JobInvitationSvgIcon>
                      <Text style={this.state.selectedType != EventTypes[2].name ? styles.typeText: styles.typeTextActive}>AÇILIŞ</Text>
                    </Card>
                  </View>
                  <View style={styles.typeColumn}>
                  <Card status='basic'  onPress={() => this.onSelect(1)} status='basic' style={this.state.selectedType == EventTypes[1].name ? styles.typeCardActive : styles.typeCard}>
                      <EngagementSvgIcon alignSelf={'center'} fill={this.state.selectedType != EventTypes[1].name ? '#666' : '#fff'} width={50} height={50}></EngagementSvgIcon>
                      <Text style={this.state.selectedType != EventTypes[1].name ? styles.typeText: styles.typeTextActive}>NİŞAN</Text>
                    </Card>
                  </View>
                </View>
          </View>
          {/* Birincil Bilgiler */}
          <View style={styles.viewInScroll}>
            <TextField
              label={"BAŞLIK"}
              validate={'required'}
              placeholder={'Başlık'}
              autoCapitalize={'words'}/>

              <TextField
              label={"AÇIKLAMA"}
              multiline={true}
              textStyle={{ minHeight: 120 }}
              style={{paddingTop: 0, paddingBottom: 0,  textAlignVertical: "top", alignItem:'top' }}
              validate={'required'}
              placeholder={'Organizasyon detayındaki görünmesini istediğiniz açıklama metni'}
              autoCapitalize={'words'}/>

              <TouchableOpacity onPress={() => this.showDatepicker('date')}  activeOpacity={1}>
                <TextField
                  label={"Organizasyon Tarihi"}
                  validate={'required'}
                  placeholder={'../../....'}
                  value={this.formatDate(this.state.date)}
                  disabled={true}
                  autoCapitalize={'words'} />
              </TouchableOpacity>
         
              <TouchableOpacity onPress={() => this.showTimepicker('start_time')} activeOpacity={1}>
                <TextField
                  label={"Başlangıç Saati"}
                  validate={'required'}
                  placeholder={'../../....'}
                  value={this.formatDate(this.state.start_time, false)}
                  disabled={true}
                  autoCapitalize={'words'} />
              </TouchableOpacity>

              <TouchableOpacity onPress={() => this.showTimepicker('end_time')} activeOpacity={1}>
                <TextField
                  label={"Bitiş Saati"}
                  validate={'required'}
                  placeholder={'../../....'}
                  disabled={true}
                  value={this.formatDate(this.state.end_time, false)}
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
          </View>
          {/* Konum Seçim Ekranı */}
          <View style={styles.viewInScroll}>
         
            <Gmap></Gmap>
          </View>
          <View style={styles.viewInScroll}>
            <Text style={styles.headerText}>ÖNİZLEME</Text>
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
    padding: 5,
    color: "#666",
    marginBottom:20
  },
  viewInScroll: {
    width: deviceWidth,
    height: deviceHeight,
    //backgroundColor: "#fff",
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
    margin:5, 
    justifyContent:'flex-start', 
    alignContent:'flex-start'
  },
  typeText: {
    textAlignVertical: "center",
    textAlign: 'center',
    marginTop:5
  },
  typeTextActive: {
    textAlignVertical: "center",
    textAlign: 'center',
    marginTop:5,
    color:'#fff'
  },
  typeCard: {
    alignContent:'center', 
    height:120,
    borderTopWidth:0,
  },
  typeCardActive: {
    alignContent:'center',
   
    backgroundColor:'#ee5253',
    height:120,
    color:'#fff',
    borderTopWidth:0
  }
});
