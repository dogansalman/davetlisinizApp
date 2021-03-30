import React, { useState, useEffect, useRef } from 'react';
import { ShareIcon, CloseXIcon, DownloadOutlineIcon } from '../components/icons';
import { StyleSheet, View, Dimensions, Animated, FlatList, Text, ImageBackground} from 'react-native';
import { PinchGestureHandler, State } from 'react-native-gesture-handler';
import { Button } from '@ui-kitten/components'
import { getPosts } from '../services/post';

const screen = Dimensions.get('screen');
const scale = new Animated.Value(1);


/*
Dummy data test
*/
// let images = [
//   'https://i.picsum.photos/id/392/1000/1000.jpg?hmac=gWSPSSeV1-d16rHVUHW9alHPz24JqEYxT1dht2zzVg0',
//   'https://i.picsum.photos/id/425/1000/1000.jpg?hmac=VwoTsRSi-YdJq1xmPYAk-_Xj67QTjk81IRmu8VSgSyg',
//   'https://i.picsum.photos/id/891/1000/1000.jpg?hmac=BpfkLDYnnmral25OZxT_oWl5l5B1v6kRjkimD0g2i4g',
//   'https://i.picsum.photos/id/876/1000/1000.jpg?hmac=3hZ3zz7kDOEr-gNv4jVE4T2Vvjkbh717GxU3QiAQoQA',
//   'https://i.picsum.photos/id/893/1000/1000.jpg?hmac=GtjSj6ZoSkFDAM-6yDZuSNoZaJ3TqDTL73zTeTM8ob8',
//   'https://i.picsum.photos/id/77/1000/1000.jpg?hmac=sR797GeGRKuUZDbpBbv5jQN8SMgPZAtvztVlnGkjd0o',
//   'https://picsum.photos/1000/1000?random=2',
//   'https://picsum.photos/1000/1000?random=3',
//   'https://picsum.photos/1000/1000?random=4',
//   'https://picsum.photos/1000/1000?random=5',
//   'https://picsum.photos/1000/1000?random=6',
//   'https://picsum.photos/1000/1000?random=7',
//   'https://picsum.photos/1000/1000?random=8',
//   'https://picsum.photos/1000/1000?random=9',
//   'https://picsum.photos/1000/1000?random=10',
//   'https://picsum.photos/1000/1000?random=11',
//   'https://picsum.photos/1000/1000?random=12',
//   'https://picsum.photos/1000/1000?random=13',
//   'https://picsum.photos/1000/1000?random=14',
//   'https://picsum.photos/1000/1000?random=15',
//   'https://picsum.photos/1000/1000?random=16',
//   'https://picsum.photos/1000/1000?random=17',
//   'https://picsum.photos/1000/1000?random=18',
//   'https://picsum.photos/1000/1000?random=19',
//   'https://picsum.photos/1000/1000?random=20',
//   'https://picsum.photos/1000/1000?random=21',
//   'https://picsum.photos/1000/1000?random=22',
//   'https://picsum.photos/1000/1000?random=23',
//   'https://picsum.photos/1000/1000?random=24',
//   'https://picsum.photos/1000/1000?random=25',
//   'https://picsum.photos/1000/1000?random=26',
//   'https://picsum.photos/1000/1000?random=27',
//   'https://picsum.photos/1000/1000?random=29',
//   'https://picsum.photos/1000/1000?random=29',
//   'https://picsum.photos/1000/1000?random=30',
//   'https://picsum.photos/1000/1000?random=31',
//   'https://picsum.photos/1000/1000?random=32',
//   'https://picsum.photos/1000/1000?random=33',
//   'https://picsum.photos/1000/1000?random=34',
//   'https://picsum.photos/1000/1000?random=36',
//   'https://picsum.photos/1000/1000?random=365',
//   'https://picsum.photos/1000/1000?random=265',
//   'https://picsum.photos/1000/1000?random=227',
//   'https://picsum.photos/1000/1000?random=291',
//   'https://picsum.photos/1000/1000?random=219',
//   'https://picsum.photos/1000/1000?random=320',
//   'https://picsum.photos/1000/1000?random=3511',
// ]
export const ImageView = ({navigation, route}) => {
 
  const [showText, setShowText] = useState(true)
  const [posts, setPosts] = useState([])
  let flatListRef = useRef();

  const RenderImageText = (props): React.ReactElement => {
    return (
      <View style={styles.txt}>
        <Text style={{ color: '#fff' }}> {showText && props.txt}</Text>
      </View>
    )
  }

  const nPinchEvent = Animated.event([{ nativeEvent: { scale: scale } }], {
    useNativeDriver: true,
  });

  const onPinchStateChange = (event) => {
    if (event.nativeEvent.scale != 1) setShowText(false)

    if (event.nativeEvent.oldState === State.ACTIVE) {
      setShowText(true)
      Animated.spring(scale, {
        toValue: 1,
        useNativeDriver: true,
        bounciness: 1,
      }).start();
    }
  };


  const onClose = () => {
    navigation.goBack();
  }

  useEffect(() => {

    // get Posts
    (async () => {
      const data = await getPosts(route.params.event_id);
      setPosts(data);  
    })()

    
    // scroll to selected image index
    // Todo doğru event bulunana kadar idarelik timeout içinde kullanılmaktadır.
    setTimeout(() => {
      //flatListRef && flatListRef.current.scrollToIndex({animated: true, index: route.params.selected});
    }, 1000)
    
  }, [route])

  return (
    
    <View style={{flex:1}}>
      <View style={{backgroundColor:'transparent', position:'absolute', zIndex:1, width:screen.width, flexDirection:'row', height:60}}>
        <Button appearance='ghost' size='large' delayPressIn={0} status='basic' accessoryLeft={ShareIcon}></Button>
        <Button appearance='ghost' size='large' delayPressIn={0} status='basic' accessoryLeft={DownloadOutlineIcon}></Button>
        <Button onPress={onClose}  size='large' delayPressIn={0} style={{marginLeft:'auto'}} appearance='ghost' status='basic' accessoryLeft={CloseXIcon}></Button>
      </View>
      <FlatList
              ref={flatListRef}
              horizontal
              pagingEnabled={true}
              contentContainerStyle={styles.container}
              data={posts}
              showsHorizontalScrollIndicator={false}
              legacyImplementation={false}
              renderItem={({ item }) => (
              <PinchGestureHandler
                onGestureEvent={nPinchEvent}
                onHandlerStateChange={(event) => onPinchStateChange(event)}>
                  <Animated.View>
                  <Animated.Image source={{ uri: item.photo}} style={[ styles.image, { transform: [{ scale: scale }]}, ]} resizeMode="contain"/>
                  {/* <RenderImageText  txt={item.description}></RenderImageText> */}
                  </Animated.View>
              </PinchGestureHandler> 
              )}
              keyExtractor={item => item.uid}
              // Performance settings
              removeClippedSubviews={true} // Unmount components when outside of window 
              initialNumToRender={1} // Reduce initial render amount
              maxToRenderPerBatch={1} // Reduce number in each render batch
              updateCellsBatchingPeriod={100} // Increase time between renders
              windowSize={9} // Reduce the window size
            />
    
    <View style={{backgroundColor:'#000', padding:5, alignContent:'flex-start', alignSelf:'flex-start', alignItems:'flex-start', width:screen.width, flexDirection:'row'}}>
        <Text style={{alignItems:'flex-start', color:'#fff', alignSelf:'flex-start', alignContent:'flex-start', textAlign:'justify'}}>ajksdhajkshdjkashdjkhasjkdha sdkj ahsdkjıoeuoıwqueın amsd asda shajkdh ajksdna sdjasd lkajsdkljaskl adjs asjdklasjdklaxxxxxxxxxxxssssssssssssssssssdasdas asd asd asd asda sdas da 02.02.2021</Text>
      </View>
    
    </View>
    
    
  );
};

const styles = StyleSheet.create(
  {
    container: {
       alignItems: "flex-start",
       backgroundColor: '#000',
       justifyContent: 'flex-start',
       alignSelf:'flex-start',
       alignContent:'flex-start'
    },
    image: {
      alignContent:'flex-start',
      alignItems:'flex-start',
      alignSelf:'flex-start',
      width: screen.width,
      height: screen.height - 165
    },
    txt: {
      //marginTop: 20,
      position:'absolute',
      zIndex:2,
      bottom:150
    }
  }
);

export default ImageView