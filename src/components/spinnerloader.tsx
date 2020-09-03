import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Spinner, Card, Modal, Text } from '@ui-kitten/components';

export const SpinnerLoader = (props) => {
  
  if(props.visible) {
    return (
      <View style={styles.container}>
        <Modal
          visible={props.visible}
          backdropStyle={styles.backdrop}
          >
         <Spinner size='giant' style={styles.spinner}></Spinner>
        </Modal>
      </View>
    );
  } else {
    return null;
  }

};

const styles = StyleSheet.create({
  container: {
    flex:1,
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
