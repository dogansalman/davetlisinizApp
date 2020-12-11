import React, {useContext} from 'react';
import { StyleSheet, Dimensions } from 'react-native';
import { Spinner, Modal } from '@ui-kitten/components';
import {LoaderContext} from './loader-context';


export const SpinnerLoader = (): React.ReactElement => {
  const {visible, setVisible} = useContext(LoaderContext);
  return (
    visible &&  <Modal visible={true} backdropStyle={styles.backdrop}> <Spinner size='giant' style={styles.spinner}></Spinner> </Modal>
  )
  
}
// export default class SpinnerLoader extends React.Component {
//   static contextType = LoaderContext
  
//   render() {
//     const { visible, setVisible } = this.context
//     if(visible.visible) {
//       return(
//             <Modal visible={true} backdropStyle={styles.backdrop}>
//               <Spinner size='giant' style={styles.spinner}></Spinner>
//             </Modal>
//       )
//     } else {
//       return null;
//     }
 
//   }

// };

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
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
  }

});


