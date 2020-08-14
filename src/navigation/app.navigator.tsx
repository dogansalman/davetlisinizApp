import React from 'react';
import {DefaultTheme, NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {createDrawerNavigator} from '@react-navigation/drawer';
import {Home} from '../screen/home';
import {Login} from '../screen/login';
import {User} from '../screen/user';
import {Signup} from '../screen/signup';
import {Button, Icon} from '@ui-kitten/components';
import {DrawerThemingShowcase} from './app-drawer';
import {MenuIcon, LeftBackButton} from '../components/icons';
import {EventOrganizationDetail} from '../screen/event-organization';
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


/* Signup Screen Stack Options */
const SignUpStack = createStackNavigator();
const SignUpStackScreen = ({navigation}) => (
  <SignUpStack.Navigator screenOptions={{
    headerShown: false,
    headerTitle: null,
  }}>
    <SignUpStack.Screen name='Signup' component={Signup}></SignUpStack.Screen>
  </SignUpStack.Navigator>
)

/* Home Screen Stack Options */
const HomeStack = createStackNavigator();
const HomeStackScreen = ({navigation}) => (
  <HomeStack.Navigator screenOptions={{
    headerShown: true,
    headerTitle: null,
    headerTransparent: false,
    headerTintColor: '#666',
    headerPressColorAndroid: '#666',
    headerLeft: () => (
      <Button appearance='ghost'  status='basic'  size='giant' accessoryLeft={MenuIcon} onPress={() => navigation.toggleDrawer()}></Button>
    ),
    headerBackImage: () => <Icon name='arrow-forward-outline'/>,
  }}>
    <HomeStack.Screen name='Home' component={Home}></HomeStack.Screen>
  </HomeStack.Navigator>
)

/* Profile Screen Stack Options */
const UserStack = createStackNavigator();
const UserStackScreen = ({navigation}) => (
  <UserStack.Navigator screenOptions={{
    headerShown: true,
    headerTitle: null,
    headerTransparent: false,
    headerTintColor: '#666',
    headerPressColorAndroid: '#666',
    headerLeft: () => (
      <Button appearance='ghost'  status='basic'  size='giant' accessoryLeft={MenuIcon} onPress={() => navigation.toggleDrawer()}></Button>
    ),
  }}>
  <UserStack.Screen name='User' component={User}></UserStack.Screen>
  </UserStack.Navigator>
)

/* Login Screen Stack Options */
const LoginStack = createStackNavigator();
const LoginStackScreen = ({navigation}) => (
  <LoginStack.Navigator screenOptions={{
    headerShown: true,
    headerTransparent: true,
    title:null,
    headerBackImage: () => <Icon name='arrow-forward-outline'/>,
  }}>
    <LoginStack.Screen name='Login' component={Login}></LoginStack.Screen>
  </LoginStack.Navigator>
)

/* Event Detail Screen Stack Options */
const EventOrganizationDetailStack = createStackNavigator();
const EventOrganizationStackScreen = ({navigation}) => (
  <EventOrganizationDetailStack.Navigator screenOptions={{
    headerShown: true,
    headerTitle: null,
    headerTransparent: false,
    headerTintColor: '#666',
    headerPressColorAndroid: '#666',
    headerLeft: () => (
      <Button appearance='ghost'  status='basic'  size='giant' accessoryLeft={LeftBackButton} onPress={() => navigation.goBack()}></Button>
    ),
    headerBackImage: () => <Icon name='arrow-forward-outline'/>,
  }}>
    <EventOrganizationDetailStack.Screen name='EventOrganization' component={EventOrganizationDetail}></EventOrganizationDetailStack.Screen>
  </EventOrganizationDetailStack.Navigator>
)


const DrawerNavigator = () => {
  return (
  <DrawerNavigate.Navigator initialRouteName='Login' screenOptions={{
    gestureEnabled: true
  }} drawerContent={(props) => <DrawerThemingShowcase props={props}/>}>
    <DrawerNavigate.Screen name='Home' component={HomeStackScreen}></DrawerNavigate.Screen>
    <DrawerNavigate.Screen name='User' component={UserStackScreen}></DrawerNavigate.Screen>
    <DrawerNavigate.Screen name='Signup' component={SignUpStackScreen}></DrawerNavigate.Screen>
    <DrawerNavigate.Screen name='EventOrganizationDetail' component={EventOrganizationStackScreen}></DrawerNavigate.Screen>
    <DrawerNavigate.Screen name='Login' component={LoginStackScreen} options={{gestureEnabled: false}} ></DrawerNavigate.Screen>
  </DrawerNavigate.Navigator>
  )
}
export const AppNavigator = (): React.ReactElement => (
  <NavigationContainer theme={navigatorTheme}>
    <DrawerNavigator></DrawerNavigator>
  </NavigationContainer>
);


