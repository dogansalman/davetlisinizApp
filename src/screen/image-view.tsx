import React from 'react';
import { StyleSheet, View, Image, Dimensions, Animated, Modal, ScrollView, Text } from 'react-native';
import { TapGestureHandler, RotationGestureHandler, PinchGestureHandler, State} from 'react-native-gesture-handler';

const screen = Dimensions.get('window');
const scale = new Animated.Value(1);


const images = [
'https://i.insider.com/5e2762f7ab49fd1ed25a9dc4?width=1100&format=jpeg&auto=webp',
'https://hips.hearstapps.com/hmg-prod.s3.amazonaws.com/images/melissamarshall-johnnydevon169-1574195943.jpeg?crop=1.00xw:0.503xh;0,0.480xh&resize=640:*',
'https://images.pexels.com/photos/2147459/pexels-photo-2147459.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
'https://images.pexels.com/photos/2147459/pexels-photo-2147459.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260'

]
export default class ChangePhone extends React.Component {

  renderImageText = (props): React.ReactElement => {
    return (
      <View style={styles.txt}>
      <Text style={{color:'#fff'}}> {props.txt}</Text>
    </View>
    )
  }

  nPinchEvent = Animated.event([{ nativeEvent: { scale: scale } }], {
      useNativeDriver: true,
  });

  onPinchStateChange = (event) => {
      if (event.nativeEvent.oldState === State.ACTIVE) {
        Animated.spring(scale, {
            toValue: 1,
            useNativeDriver: true,
            bounciness: 1,
        }).start();
      }
  };

    constructor(props) {
        super(props)
        this.state = {
          'showSpinner': false
        };
    }
    render() {
        return (
            <ScrollView scrollEnabled={true} nestedScrollEnabled={true} pagingEnabled horizontal>
            {
              images.map((image, index) => (
                <View key={(index +3)} style={styles.container}>
                    <PinchGestureHandler
                    key={(index +1)}
                    onGestureEvent={this.nPinchEvent}
                    onHandlerStateChange={this.onPinchStateChange}> 
                 
                    <Animated.Image
                      key={index}
                      source={{ uri:image}}
                      style={[
                        styles.image,
                        {
                          transform: [{ scale: scale }],
                        },
                      ]}
                      resizeMode="cover"
                    />
                    </PinchGestureHandler>  
                    <this.renderImageText key={(index +2)} txt={'Düğünümüz çok güzeldi harika bir kare'}/> 
                </View>
              ))
            }
            </ScrollView>
        );
      }
    };
    
    const styles = StyleSheet.create(
      {
        container: {
          flex: 1,
          backgroundColor: '#000',
          alignItems: 'center',
          justifyContent: 'center',
        },
        image: {
          width: screen.width,
          height: screen.width,
        },
        txt: {
          marginTop:20
        }
      }
    );