import React from 'react';
import {DefaultTheme, NavigationContainer} from '@react-navigation/native';
import {AuthNavigator} from './auth-navigrator'
/*
 * Navigation theming: https:/navigatorTheme/reactnavigation.org/docs/en/next/themes.html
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

export const AppNavigator = (): React.ReactElement => (
  <AuthNavigator></AuthNavigator>
);
