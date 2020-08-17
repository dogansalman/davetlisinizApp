import React from 'react';
import {DefaultTheme, NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {createDrawerNavigator} from '@react-navigation/drawer';
import {Home} from '../screen/home';
import {Login} from '../screen/login';
import {User} from '../screen/user';
import {Signup} from '../screen/signup';
import {Button, Icon} from '@ui-kitten/components';
import {MenuIcon, LeftBackButton} from '../components/icons';
import {EventOrganizationDetail} from '../screen/event-organization';
import { BottomTabNavigationOptions, createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import {HomeBottomNavigation} from './app-tab.navigration'
import AuthNavigator from './auth-navigrator'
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
