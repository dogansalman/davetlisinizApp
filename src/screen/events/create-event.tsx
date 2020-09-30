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
          persistentScrollbar={true}
          ref={this.scrollViewRef}
          indicatorStyle={"black"}
        >
          <View style={styles.firstView}>
            <View style={{ flex: 1 }}>
              

              <View style={{ flex: 1, flexDirection: "row" }}>
                  <View style={{ flex: 0.5, flexDirection: "column", margin:5, alignContent:'space-between'}}>
                    <Card status='basic'>
                      <FacebookIcon></FacebookIcon>
                      <Text>Basic</Text>
                    </Card>
                  </View>
                  <View style={{ flex: 0.5, flexDirection: "column", margin:5, alignContent:'space-between'}}>
                    <Card status='basic'>
                      <FacebookIcon></FacebookIcon>
                      <Text>Basic</Text>
                    </Card>
                  </View>

                </View>


                <View style={{ flex: 1, flexDirection: "row" }}>
                  <View style={{ flex: 0.5, flexDirection: "column", margin:5, alignContent:'space-between'}}>
                    <Card status='basic'>
                      <FacebookIcon></FacebookIcon>
                      <Text>Basic</Text>
                    </Card>
                  </View>
                  <View style={{ flex: 0.5, flexDirection: "column", margin:5, alignContent:'space-between'}}>
                    <Card status='basic'>
                      <FacebookIcon></FacebookIcon>
                      <Text>Basic</Text>
                    </Card>
                  </View>

                </View>

              </View>

            <View>
              <Button
                appearance="ghost"
                onPress={() => this.onScrollNext(1)}
                status="basic"
              >
                İLERİ
              </Button>
            </View>
          </View>

          <View style={styles.secondView}>
            <Text style={styles.headerText}>Second View</Text>
          </View>

          <View style={styles.thirdView}>
            <Text style={styles.headerText}>Third View</Text>
          </View>

          <View style={styles.forthView}>
            <Text style={styles.headerText}>Forth View</Text>
          </View>
        </Animated.ScrollView>
      </View>
    );
  }
}

/* Styles */
const styles = StyleSheet.create({

  cardContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 40,
    backgroundColor: '#ecf0f1',
  },
  paragraph: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#34495e',
  },

  tinyButtonContainer: {
    alignItems: "center",
    marginTop: 10,
    padding: 5,
  },
  tinyButton: {
    color: "#d5d5d5",
    fontSize: 14,
    marginVertical: 0,
  },
  eventTypeContainer: {
    flexDirection: "row",
  },
  container: {
    flex: 1,
    justifyContent: "flex-start",
    width: deviceWidth,
    alignItems: "stretch",
    backgroundColor: "#fff",
    marginTop:60
  },
  headerText: {
    fontSize: 30,
    textAlign: "center",
    margin: 10,
    color: "#666",
    fontWeight: "bold",
  },
  firstView: {
    width: deviceWidth,
    height: deviceHeight,
    backgroundColor: "#fff",
    padding: 16,
    justifyContent: "flex-start",
  },
  secondView: {
    width: deviceWidth,
    height: deviceHeight,
    backgroundColor: "#9C27B0",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },
  thirdView: {
    width: deviceWidth,
    backgroundColor: "#3F51B5",
    height: deviceHeight,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },
  forthView: {
    width: deviceWidth,
    height: deviceHeight,
    backgroundColor: "#009688",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },
  formContainer: {
    marginTop: 48,
    paddingHorizontal: 16,
    width: deviceWidth,
    backgroundColor: "#F44336",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },
  divider: {
    marginTop: 30,
  },
});
