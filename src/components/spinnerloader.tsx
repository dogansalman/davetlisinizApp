import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Spinner,  Modal } from '@ui-kitten/components';


export const SpinnerLoader = (props: any): React.ReactElement => {
  
  if(props.visible) {
    return (
      <View style={styles.container}>
        <Modal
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
