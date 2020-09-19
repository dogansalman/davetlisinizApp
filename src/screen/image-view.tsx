import React from 'react';
import { StyleSheet, View, Image, Dimensions, Animated, Modal, ScrollView, Text } from 'react-native';
import { TapGestureHandler, RotationGestureHandler, PinchGestureHandler, State} from 'react-native-gesture-handler';

const screen = Dimensions.get('window');
const scale = new Animated.Value(1);

let images = [
  'https://i.insider.com/5e2762f7ab49fd1ed25a9dc4?width=1100&format=jpeg&auto=webp',
  'https://hips.hearstapps.com/hmg-prod.s3.amazonaws.com/images/melissamarshall-johnnydevon169-1574195943.jpeg?crop=1.00xw:0.503xh;0,0.480xh&resize=640:*',
  'https://images.pexels.com/photos/2147459/pexels-photo-2147459.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
  'https://images.pexels.com/photos/2147459/pexels-photo-2147459.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260'
  ]
export default class ImageView extends React.Component {

nPinchEvent = Animated.event([{ nativeEvent: { scale: scale } }], {
    useNativeDriver: true,
});

handleScroll = (event)  => {
  this.setState({'showText': true})
}

onPinchStateChange = (event, index) => {
      if(event.nativeEvent.scale != 1)  this.setState({'showText': false})

      if (event.nativeEvent.oldState === State.ACTIVE) {
        console.log("ACTIVE")
        this.setState({'showText': true})
        Animated.spring(scale, {
            toValue: 1,
            useNativeDriver: true,
            bounciness: 1,
        }).start();
      }
  };

  renderImageText = (props): React.ReactElement => {
  
      return (
        <View style={styles.txt}>
          <Text style={{color:'#fff'}}> {this.state.showText && props.txt}</Text>       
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
          
          
            <ScrollView  onMomentumScrollEnd={this.handleScroll} scrollEnabled={true}  directionalLockEnabled automaticallyAdjustContentInsets={false} alwaysBounceVertical={false} pagingEnabled={true} scrollsToTop={false}  maximumZoomScale={1}
            minimumZoomScale={1}
            bouncesZoom={true} horizontal>
            {
              images.map((image, index) => (
                <Animated.View style={styles.container} >
                  <ScrollView onMomentumScrollEnd={this.handleScroll} contentContainerStyle={{flexGrow: 1, justifyContent:'center', alignItems:'center' }}>
                    
                    <PinchGestureHandler
                    key={index}
                    onGestureEvent={this.nPinchEvent}
                    onHandlerStateChange={(event) => this.onPinchStateChange(event, index)}>
                    <Animated.Image
                      source={{
                        uri: image
                      }}
                      style={[
                        styles.image,
                        {
                          transform: [{ scale: scale }],
                        },
                      ]}
                      resizeMode="cover"
                    />
                  </PinchGestureHandler>  
                  <this.renderImageText txt={'Lorem ipsum sit amet dolor set'}></this.renderImageText>
                  </ScrollView>
                </Animated.View>
               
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
          alignItems: "center",
          backgroundColor: '#000',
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