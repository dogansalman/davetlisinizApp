import React, { Component } from 'react';

import { StyleSheet, View, Text, Image } from 'react-native';

export default class ActionBarImage extends Component {
  render() {
    return (
      <View style={{ flexDirection: 'row' }}>
        <Image
          source={require('../assets/images/logo_d.png')}
          style={{
            width: 45,
            height: 45,
           // borderRadius: 40 / 2,
            marginLeft: 15,
          }}
        />
      </View>
    );
  }
}