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
          <Card disabled={true}>
              <Spinner size='large' style={styles.spinner}></Spinner>
          </Card>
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
    alignContent: 'center'
  },
  spinner: {
    alignContent:'center'
  },
  backdrop: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  }
});