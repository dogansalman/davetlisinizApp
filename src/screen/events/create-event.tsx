import React from "react";
import {
  ScrollView,
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
  SafeAreaView,
  Dimensions,
  Animated,
} from "react-native";
import {
  Button,
  Layout,
  Divider,
  AutocompleteItem,
  Autocomplete,
  Card
} from "@ui-kitten/components";



import LoaderContext from "../../components/loader-context";
import { TextField } from "../../components/textfield";
import { Validation } from "../../components/validation";
import { showToastr } from "../../services/toastr";
import { KeyboardView } from "../../components/keyboard-view";
import { EventTypes } from "../../model/event-types";
import {ArrowForwardIcon, FacebookIcon, GoogleIcon, TwitterIcon } from '../../components/icons';


const filter = (item, query) =>
  item.name.toLowerCase().includes(query.toLowerCase());

const renderOption = (item, index) => (
  <AutocompleteItem key={index} title={item.name} />
);
const deviceWidth = Dimensions.get("window").width;
const deviceHeight = Dimensions.get("window").height;

export default class CreateEvent extends React.Component {
  static contextType = LoaderContext;
  constructor(props) {
    super(props);
    // this.context.setVisible({ visible: true });
    this.state = {
      value: "",
      data: EventTypes,
    };
  }

  scrollViewRef = React.createRef();

  onChangeText = (query) => {
    this.setState({ value: query });
    this.setState({ data: EventTypes.filter((item) => filter(item, query)) });
  };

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
              //onChangeText={value => this.setState({'lastname': value})}
              placeholder={'Başlık'}
              autoCapitalize={'words'}/>

              <TextField
              label={"AÇIKLAMA"}
              multiline={true}
              textStyle={{ minHeight: 64 }}
              validate={'required'}
              //onChangeText={value => this.setState({'lastname': value})}
              placeholder={'Organizasyon detayındaki görünmesini istediğiniz açıklama metni'}
              autoCapitalize={'words'}/>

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
