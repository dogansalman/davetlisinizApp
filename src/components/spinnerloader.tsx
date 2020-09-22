import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Spinner, Modal } from '@ui-kitten/components';
import LoaderContext from './loader-context';



export default class SpinnerLoader extends React.Component {
  static contextType = LoaderContext
  
  render() {
    const { visible, setVisible } = this.context
    if(visible.visible) {
      return(
        <View style={styles.container}>
            <Modal visible={true} backdropStyle={styles.backdrop}>
              <Spinner size='giant' style={styles.spinner}></Spinner>
            </Modal>
        </View>
      )
    } else {
      return null;
    }
 
  }

};

const styles = StyleSheet.create({
  container: {
    alignContent: 'center',
    backgroundColor: '#ffffff'
  },
  
  spinner: {
    alignContent:'center',
  },
  backdrop: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
  }

});


