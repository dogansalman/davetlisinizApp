import React from 'react';
import {DefaultTheme, NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {createDrawerNavigator} from '@react-navigation/drawer';

import {Login} from '../screen/login';
import {Profile} from '../screen/profile';
import {Signup} from '../screen/signup';
import transformer from 'babel-jest';


/*
 * Navigation theming: https://reactnavigation.org/docs/en/next/themes.html
 */
const navigatorTheme = {
  ...DefaultTheme,
  screen: {

  },
  colors: {
    ...DefaultTheme.colors,
    // prevent layout blinking when performing navigation
    background: 'white',
  },

};



const HomeStack = createStackNavigator();



const HomeStackScreen = () => {
  return (
    <HomeStack.Navigator initialRouteName="Login" screenOptions={
      {
        headerShown:false,
        animationEnabled: true
      }
    }>
      <HomeStack.Screen name="Login" component={Login}/>
      <HomeStack.Screen name="Profile"  component={Profile} />
      <HomeStack.Screen name="Signup" component={Signup}/>
    </HomeStack.Navigator>
  );
};

export const AppNavigator = (): React.ReactElement => (
  <NavigationContainer theme={navigatorTheme}>
    <HomeStackScreen></HomeStackScreen>
  </NavigationContainer>
);
