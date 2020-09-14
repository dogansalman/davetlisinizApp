import React from 'react';
import { StyleSheet, View, Image, Dimensions, Animated, Modal } from 'react-native';
import { TapGestureHandler, RotationGestureHandler, PinchGestureHandler, State} from 'react-native-gesture-handler';


const screen = Dimensions.get('window');

const scale = new Animated.Value(1);

const nPinchEvent = Animated.event([{ nativeEvent: { scale: scale } }], {
    useNativeDriver: true,
});

const onPinchStateChange = (event) => {
    if (event.nativeEvent.oldState === State.ACTIVE) {
    Animated.spring(scale, {
        toValue: 1,
        useNativeDriver: true,
        bounciness: 1,
    }).start();
    }
};

export default class ChangePhone extends React.Component {

    constructor(props) {
        super(props)
        this.state = {
          'showSpinner': false,
        };
    }
    render() {
        return (
          <View style={styles.container}>
          <PinchGestureHandler
            onGestureEvent={nPinchEvent}
            onHandlerStateChange={onPinchStateChange}
          >
            <Animated.Image
              source={{
                uri:
                  'https://images.pexels.com/photos/2147459/pexels-photo-2147459.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
              }}
              style={[
                styles.image,
                {
                  transform: [{ scale: scale }],
                },
              ]}
              resizeMode="contain"
            />
          </PinchGestureHandler>
       </View>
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
        }
      }
    );