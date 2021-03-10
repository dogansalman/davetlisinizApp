import React from 'react';
import {StyleSheet, Text, View, Dimensions} from 'react-native';
import {Button} from '@ui-kitten/components';
import {CloseIcon} from './icons';

type Props = {
  onPress: () => any;
  header: string
};
const {width} = Dimensions.get('screen');

const DefaultModalContent: React.FC<Props> = props => (
  <View style={styles.content}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={styles.headerText}> {props?.header}</Text>
          <Button delayPressIn={0} style={styles.closeButton} appearance='ghost' status='basic' onPress={props.onPress} accessoryLeft={CloseIcon}/>
      </View>

    <View style={{padding:22}}>
      {props.children}
    </View>
  </View>
);

const styles = StyleSheet.create({
  content: {
    backgroundColor: '#fff',
    padding: 0,
    borderRadius: 4,
    borderColor: 'rgba(0, 0, 0, 0.1)',
    width: width
  },
  headerText: {
    fontSize: 16,
    textAlign: "center",
    alignContent: 'center',
    alignItems: 'center',
    color: "#666",
    alignSelf: 'center',

  },
  contentTitle: {
    fontSize: 20,
    paddingTop:5,
    marginBottom: 0,
    
    alignSelf:'center',
    alignContent:'center',
    alignItems:'center'
  },
  closeButton: {
    alignSelf:'flex-end', 
    alignItems:'flex-end', 
    alignContent:'flex-end'
  }
});

export default DefaultModalContent;