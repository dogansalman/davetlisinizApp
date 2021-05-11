import React, {useContext} from 'react';
import { StyleSheet, Dimensions } from 'react-native';
import { Modal } from '@ui-kitten/components';
import {LoaderContext} from './loader-context';
import LottieView from 'lottie-react-native';

export const SpinnerLoader = (): React.ReactElement => {
  const {visible} = useContext(LoaderContext);
  return (
    visible &&  <Modal visible={true} backdropStyle={styles.backdrop}><LottieView autoPlay={true} style={{ width: 500, height: 281, backgroundColor: 'transparent', }} source={require('../assets/lottie/loader.json')} /></Modal>
  )
  
}
const styles = StyleSheet.create({
  container: {
    flex:1,
    alignContent: 'center',
    backgroundColor: '#ffffff',
    width:  Dimensions.get("window").width,
    height:  Dimensions.get("window").height
  },
  
  spinner: {
    alignContent:'center',
  },
  backdrop: {
    backgroundColor: '#ffffff96',
  }

});


