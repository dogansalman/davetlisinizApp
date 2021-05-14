import React, { useState, useEffect, useRef } from 'react';
import { ShareIcon, CloseXIcon, DownloadOutlineIcon, TrashIcon } from '../components/icons';
import { StyleSheet, View, Dimensions, Animated, FlatList, Pressable, Text, Alert} from 'react-native';
import { PinchGestureHandler, State } from 'react-native-gesture-handler';
import { downloadFromUrl, downloadToTemp} from '../services/storage';
import * as Sharing from 'expo-sharing';
import { showToastr } from '../services/toastr';
import { LoaderContext } from "../components/loader-context";
import { useContext } from 'react'
import { removePost } from '../services/post';
import * as MediaLibrary from 'expo-media-library';

const screen = Dimensions.get('screen');
const scale = new Animated.Value(1);

export const ImageView = ({navigation, route}) => {
 
  const {setVisible} = useContext(LoaderContext)
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const [showTools, setShowTools] = useState(true)
  const [viewIndex, setViewIndex] = useState(0)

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

  const _onScrollEnd = (e) => {
    let currentIndex = Math.min(Math.max(Math.floor(e.nativeEvent.contentOffset.x / screen.width + 0.5) + 1, 0), route.params.posts.length) -1;
    setViewIndex(currentIndex);
  }

  const onShare = async (url) => {
    setVisible(true)
    try {
      const uri = await downloadToTemp(url)
      setVisible(false)
      Sharing.shareAsync(uri) 
    } catch (error) {
      setVisible(false)
      showToastr('Kaynağa erişilemedi.', 'error')
    }
  }

  const getItemLayout = (data, index) => {
    return { length: Dimensions.get('window').width, offset: Dimensions.get('screen').width * index, index };
  }

  const postRemoveConfirm = (post) => {
    Alert.alert("Onay", "Gönderi yayından kaldırılacak onaylıyor musunuz ?", [
      {
        text: "Hayır",
        onPress: () => null,
        style: "cancel"
      },
      {
        text: "Evet",
        onPress: () => {
          setVisible(true);
          removePost(route.params.event_id, post.uid).then(() => {
            setVisible(false);
            onClose();
            showToastr("Gönderi kaldırıldı.", 'success');
          }).catch((err) => showToastr("Üzgünüm bir sorun oluştu.", 'error'))
        },
        style: "cancel"
      }
    ]);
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
    flatListRef && flatListRef.current.scrollToIndex({animated: true, index: route.params.selected});    
    return () => {};
  }, [route.params])


  return (
    <View style={{flex:1}}>
      <Animated.View style={[ {opacity: fadeAnim }, {backgroundColor:'#00000061', position:'absolute', zIndex:1, width:screen.width, flexDirection:'row', height:50 }]}>
        <Pressable onPress={() => onShare(route.params.posts[viewIndex].photo)} style={({ pressed }) => [{opacity: pressed ? .7 : 1}, styles.headerButton]}>
          <View style={{height:30, width:30}}>
            <ShareIcon fill={'#fff'} width={22} height={22}></ShareIcon>
          </View>
        </Pressable>
        <Pressable onPress={() => downloadFromUrl(route.params.posts[viewIndex].photo)} style={({ pressed }) => [{opacity: pressed ? .7 : 1}, styles.headerButton]}>
          <View style={{height:30, width:30}}>
            <DownloadOutlineIcon fill={'#fff'} width={22} height={22}></DownloadOutlineIcon>
          </View>
        </Pressable>
        { route.params.allow_edit && <Pressable onPress={() => postRemoveConfirm(route.params.posts[viewIndex])} style={({ pressed }) => [{opacity: pressed ? .7 : 1}, styles.headerButton]}>
          <View style={{height:30, width:30}}>
            <TrashIcon fill={'#fff'} width={22} height={22}></TrashIcon>
          </View>
        </Pressable>}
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
        onMomentumScrollEnd={_onScrollEnd}
        getItemLayout={getItemLayout}
        data={route.params.posts}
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
        initialNumToRender={2} // Reduce initial render amount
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