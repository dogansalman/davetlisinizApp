import React, { useState, useEffect, useRef } from 'react';
import { ShareIcon, CloseXIcon, DownloadOutlineIcon } from '../components/icons';
import { StyleSheet, View, Dimensions, Animated, FlatList, Text, Pressable, ToastAndroid} from 'react-native';
import { PinchGestureHandler, State } from 'react-native-gesture-handler';
import { getPosts } from '../services/post';

import * as Permissions from 'expo-permissions';
import * as MediaLibrary from 'expo-media-library';
import * as FileSystem from 'expo-file-system';
import { showToastr } from "../services/toastr";

const screen = Dimensions.get('screen');
const scale = new Animated.Value(1);

export const ImageView = ({navigation, route}) => {
 
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const [showTools, setShowTools] = useState(true)
  const [posts, setPosts] = useState([])

  let flatListRef = useRef();

  const nPinchEvent = Animated.event([{ nativeEvent: { scale: scale } }], {
    useNativeDriver: true,
  });

  const onPinchStateChange = (event) => {

    if (event.nativeEvent.scale != 1) {
      setShowTools(false)
    }

    if (event.nativeEvent.oldState === State.ACTIVE) {
      setShowTools(true)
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


  // TODO aktif url'i al download kod bloğunu storage a taşı.
  const download = async (url) => {

    const perm = await Permissions.askAsync(Permissions.CAMERA_ROLL);
    if (perm.status != 'granted') {
      return;
    }

    showToastr('İndiriliyor...','info', 'top')

    const uri =  url;
    const fileUri: string = `${FileSystem.documentDirectory}${'test.jpg'}`;
    const downloadedFile: FileSystem.FileSystemDownloadResult = await FileSystem.downloadAsync(uri, fileUri);
    showToastr('İndirme Tamamlandı.','success', 'top')

    if (downloadedFile.status != 200) {
      showToastr('İndirme Başarısız', 'error', 'top');
    }


    try {
      const asset = await MediaLibrary.createAssetAsync(downloadedFile.uri);
      const album = await MediaLibrary.getAlbumAsync('Download');
      if (album == null) {
        await MediaLibrary.createAlbumAsync('Download', asset, false);
      } else {
        await MediaLibrary.addAssetsToAlbumAsync([asset], album, false);
      }
    } catch (e) {
      showToastr('İndirme Başarısız', 'error', 'top');
    }

  }

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: showTools ? 1 : 0,
      duration: 50,
      useNativeDriver: true
    }).start();

    return () => {}

  }, [showTools])

  useEffect(() => {

    // get Posts
    (async () => {
      const data = await getPosts(route.params.event_id);
      setPosts(data);  
    })()

    
    // scroll to selected image index
    // Todo doğru event bulunana kadar idarelik timeout içinde kullanılmaktadır.
    setTimeout(() => {
     // flatListRef && flatListRef.current.scrollToIndex({animated: true, index: route.params.selected});
    }, 1000)
    }, [route])


  return (
    <View style={{flex:1}}>
      <Animated.View style={[ {opacity: fadeAnim }, {backgroundColor:'#00000061', position:'absolute', zIndex:1, width:screen.width, flexDirection:'row', height:50 }]}>
        <Pressable style={({ pressed }) => [{opacity: pressed ? .7 : 1}, styles.headerButton]}>
          <View style={{height:30, width:30}}>
            <ShareIcon  fill={'#fff'} width={22} height={22}></ShareIcon>
          </View>
        </Pressable>
        <Pressable onPress={download} style={({ pressed }) => [{opacity: pressed ? .7 : 1}, styles.headerButton]}>
          <View style={{height:30, width:30}}>
            <DownloadOutlineIcon fill={'#fff'} width={22} height={22}></DownloadOutlineIcon>
          </View>
        </Pressable>
        <Pressable onPress={onClose} style={({ pressed }) => [{opacity: pressed ? .7 : 1}, styles.headerButton, {marginLeft:'auto'}]}>
          <View style={{height:30, width:30}}>
            <CloseXIcon  fill={'#fff'} width={22} height={22}></CloseXIcon>
          </View>
        </Pressable>
      </Animated.View>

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
              <Animated.View style={[styles.footerContainer, {opacity: fadeAnim }]}>
                <Text style={styles.footerDesc}> {item.description} </Text>
                <Text style={styles.footerDate}>{item.added}</Text>
              </Animated.View>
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
    headerButton: {
      margin:10
    },
    footerContainer: {
      backgroundColor:'#00000061',
      padding:5,  
      width:screen.width,
      height:90, 
      justifyContent:'space-between', 
      flexDirection:'column'
    },
    footerDesc: {
      alignItems:'flex-start', 
      color:'#fff',  
      textAlign:'justify'
    },
    footerDate: {
      color:'#fff', 
      alignSelf:'flex-end', 
      textAlign:'justify', 
      marginRight:5
    }
  }
);

export default ImageView