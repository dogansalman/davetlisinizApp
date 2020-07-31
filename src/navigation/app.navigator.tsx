import React from 'react';
import {DefaultTheme, NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {createDrawerNavigator} from '@react-navigation/drawer';
import {Home} from '../screen/home';
import {Login} from '../screen/login';
import {Profile} from '../screen/profile';
import {Signup} from '../screen/signup';
import {Drawer, Icon} from '@ui-kitten/components';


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


const DrawerNavigate = createDrawerNavigator();
const SignUpStack = createStackNavigator();
const SignUpStackScreen = ({navigation}) => (
  <SignUpStack.Navigator screenOptions={{
    headerShown: false,
  }}>
    <SignUpStack.Screen name='Signup' component={Signup}></SignUpStack.Screen>

  </SignUpStack.Navigator>
)
const LoginStack = createStackNavigator();
const LoginStackScreen = ({navigation}) => (
  <LoginStack.Navigator screenOptions={{
    headerShown: true,
    headerTransparent: true,
    headerBackImage: () => <Icon name='arrow-forward-outline'/>,
  }}>
    <LoginStack.Screen name='Login' component={Login}></LoginStack.Screen>
  </LoginStack.Navigator>
)

const DrawerNavigator = () => {
  return (
  <DrawerNavigate.Navigator initialRouteName='Login' >
    <DrawerNavigate.Screen name='Home' component={Home}></DrawerNavigate.Screen>
    <DrawerNavigate.Screen name='Profile' component={Profile}></DrawerNavigate.Screen>
    <DrawerNavigate.Screen name='Signup' component={SignUpStackScreen}></DrawerNavigate.Screen>
    <DrawerNavigate.Screen name='Login' component={LoginStackScreen} options={{gestureEnabled: false}} ></DrawerNavigate.Screen>
  </DrawerNavigate.Navigator>
  )
}
export const AppNavigator = (): React.ReactElement => (
  <NavigationContainer theme={navigatorTheme}>
    <DrawerNavigator></DrawerNavigator>
  </NavigationContainer>
);
