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
  Card
} from "@ui-kitten/components";

import DateTimePicker from '@react-native-community/datetimepicker';
import LoaderContext from "../../components/loader-context";
import { TextField } from "../../components/textfield";
import { Validation } from "../../components/validation";
import { showToastr } from "../../services/toastr";
import { KeyboardView } from "../../components/keyboard-view";
import { EventTypes } from "../../model/event-types";
import {FacebookIcon } from '../../components/icons';




const renderPhotoButton = (): React.ReactElement => (
  <Button
    style={styles.photoButton}
    size='small'
    status='basic'
    accessoryLeft={CameraIcon}
  />
);


const deviceWidth = Dimensions.get("window").width;
const deviceHeight = Dimensions.get("window").height;

export default class CreateEvent extends React.Component {

  static contextType = LoaderContext;

  constructor(props) {
    super(props);
    // this.context.setVisible({ visible: true });
    this.state = {
      value: '',
      mode: 'date',
      date: new Date(),
      start_time: '',
      end_time: '',
      showDateDialog: false,
      data: EventTypes,
      key: '',
      date_value: ''
    };
  }


  scrollViewRef = React.createRef();

  onChange = (event, selectedDate) => {
  
    this.setState({'showDateDialog': Platform.OS === 'ios'})
    
    
    if(this.state.key == 'start_time') {

      const currentDate = selectedDate || this.state.start_time;
      this.setState({'start_time': currentDate })
    }
    if(this.state.key == 'end_time') {
      const currentDate = selectedDate || this.state.end_time;
      this.setState({'end_time':  currentDate.toISOString().split('T')[0]})
    }
    if(this.state.key == 'date') {

      const currentDate = selectedDate || this.state.date;
      console.log(selectedDate, 'step1')
      if(currentDate) this.setState({'date': currentDate.toISOString().split('T')[0]})
    }

  };
  
  showMode = (currentMode) => {
    this.setState({'showDateDialog': true})
    this.setState({'mode':currentMode})
  };
  
   showDatepicker = (key) => {
     console.log(key, "step4")
    this.showMode('date');
    this.setState({'key':key})
    console.log(this.state.date, "step5")
    this.setState({'date_value': this.state.date})
  };
  
  showTimepicker = (key) => {
    this.showMode('time');
    this.setState({'key':key})
  };

  onGetDate = () => {
    console.log(this.state.key, 'step3')
    if(this.state.key == 'start_time' ) {
      return new Date(this.state.start_time);
    }
    if(this.state.key == 'end_time' ) {
      return new Date(this.state.end_time);
    }
    if(this.state.key == 'date' ) {
      console.log(this.state.date, "step2");
      return this.state.date;
    }
    return null
  }

  onSelect = (index) => {
    this.setState({ value: EventTypes[index].name });
  };

  componentDidMount() {
    this.context.setVisible({ visible: false });
  }
  onScrollNext = (index) => {
    this.scrollViewRef.current
      .getNode()
      .scrollTo({ x: index * deviceWidth, animated: true });
  };

  render() {
    return (
      <View style={styles.container}>
        <Animated.ScrollView
          horizontal={true}
          pagingEnabled={true}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{backgroundColor:'#fff'}}
          persistentScrollbar={true}
          ref={this.scrollViewRef}
          indicatorStyle={"black"}
        >
          <View style={styles.viewInScroll}>
              <View style={styles.typeContainerRow}>
                  <View style={styles.typeColumn}>
                    <Card status='basic' style={styles.typeCard}>
                      <FacebookIcon></FacebookIcon>
                      <Text style={styles.typeText}>Basic</Text>
                    </Card>
                  </View>
                  <View style={styles.typeColumn}>
                  <Card status='basic' style={styles.typeCard}>
                      <FacebookIcon></FacebookIcon>
                      <Text style={styles.typeText}>Basic</Text>
                    </Card>
                  </View>
                </View>
              <View style={styles.typeContainerRow}>
                <View style={styles.typeColumn}>
                  <Card status='basic' style={styles.typeCard}>
                      <FacebookIcon></FacebookIcon>
                      <Text style={styles.typeText}>Basic</Text>
                    </Card>
                  </View>
                  <View style={styles.typeColumn}>
                  <Card status='basic' style={styles.typeCard}>
                      <FacebookIcon></FacebookIcon>
                      <Text style={styles.typeText}>Basic</Text>
                    </Card>
                  </View>
                </View>
          </View>
          <View style={styles.viewInScroll}>

            <TextField
              label={"BAŞLIK"}
              validate={'required'}
              placeholder={'Başlık'}
              autoCapitalize={'words'}/>

              <TextField
              label={"AÇIKLAMA"}
              multiline={true}
              textStyle={{ minHeight: 64 }}
              validate={'required'}
              placeholder={'Organizasyon detayındaki görünmesini istediğiniz açıklama metni'}
              autoCapitalize={'words'}/>

              <TouchableOpacity onPress={() => this.showDatepicker('date')}  activeOpacity={1}>
                <TextField
                  label={"Organizasyon Tarihi"}
                  validate={'required'}
                  placeholder={'../../....'}
                  value={this.state.date}
                  disabled={true}
                  autoCapitalize={'words'} />
              </TouchableOpacity>
         
              <TouchableOpacity onPress={() => this.showTimepicker('start_time')} activeOpacity={1}>
                <TextField
                  label={"Başlangıç Saati"}
                  validate={'required'}
                  placeholder={'../../....'}
                  value={this.state.start_time}
                  disabled={true}
                  autoCapitalize={'words'} />
              </TouchableOpacity>

              <TouchableOpacity onPress={() => this.showTimepicker('end_time')} activeOpacity={1}>
                <TextField
                  label={"Bitiş Saati"}
                  validate={'required'}
                  placeholder={'../../....'}
                  disabled={true}
                  value={this.state.end_time}
                  autoCapitalize={'words'} />
              </TouchableOpacity>
              

              {this.state.showDateDialog && (
                <DateTimePicker
                  testID="dateTimePicker"
                  value={new Date(this.state.date_value)}
                  mode={this.state.mode}
                  is24Hour={true}
                  display='spinner'
                  onChange={this.onChange}
                />
              )}

              
          </View>
          <View style={styles.viewInScroll}>
            <Text style={styles.headerText}>Third View</Text>
          </View>
          <View style={styles.viewInScroll}>
            <Text style={styles.headerText}>Forth View</Text>
          </View>
        </Animated.ScrollView>

        <View>
          <Button
            appearance="ghost"
            onPress={() => this.onScrollNext(1)}
            status="basic"> İLERİ
          </Button>
        </View>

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
    fontSize: 30,
    textAlign: "center",
    margin: 10,
    color: "#666",
    fontWeight: "bold",
  },
  viewInScroll: {
    width: deviceWidth,
    height: deviceHeight,
    backgroundColor: "#fff",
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
    textAlignVertical: "center", textAlign: 'center'
  },
  typeCard: {
    alignContent:'center', height:120
  }
});
