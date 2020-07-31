import React from 'react';
import { RouteProp } from '@react-navigation/core';
import {
  BottomTabNavigationOptions,
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import {View} from 'react-native';
import {Button, Text} from '@ui-kitten/components';
import {ImageOverlay} from '../components/image-overlay.component';




export const Profile =  ({ navigation }): React.ReactElement => {
  const onNavigate = (): void => {
    navigation && navigation.navigate('Profile');
  };
  return (
    <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
      <Text>User Profile</Text>
      <Button
        status='control'
        size='large'
        onPress={onNavigate}>
        SIGN IN
      </Button>
    </View>
  );

};
