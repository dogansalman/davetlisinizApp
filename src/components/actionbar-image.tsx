import React, { Component } from 'react';

import { StyleSheet, View, Image } from 'react-native';
import { Text } from '@ui-kitten/components';
import { HeaderBackground } from '@react-navigation/stack';

export default class ActionBarImage extends Component {
  render() {
    return (
      <View style={{ flexDirection: 'row', flex: 1, justifyContent: 'space-around', alignItems: 'stretch' }}>
        <View>
          <Image
            source={require('../assets/images/image-app-icon.png')}
            style={{
              width: 45,
              height: 45,
              borderRadius: 40 / 2,
              marginLeft: 15,
            }}
          />

        </View>
        <Text category='p2' style={{ padding: 15, color: '#fff' }}>  </Text>
      </View>
    );
  }
}