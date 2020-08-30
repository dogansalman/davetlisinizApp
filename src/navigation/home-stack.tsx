import * as React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'
import {HomeBottomNavigation} from './app-tab.navigration'
import Home from '../screen/home'
import {User} from '../screen/user';
import UserDetail from '../screen/user-detail'
import ChangePhone from '../screen/change-phone';
import {Button, Icon} from '@ui-kitten/components';
import {createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import {MenuIcon, LeftBackButton, LogoIcon} from '../components/icons';
import {EventOrganizationDetail} from '../screen/event-organization';
import ActionBarImage from '../components/actionbar-image';
const BottomTab = createBottomTabNavigator();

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
      <ActionBarImage></ActionBarImage>
    ),
  }}>
    <HomeStack.Screen name='Home' component={Home}></HomeStack.Screen>
  </HomeStack.Navigator>
)


/* User Detail Screen Stack Options */
const UserDetailStack = createStackNavigator();
const UserDetailStackScreen = ({navigation}) => (
  <UserDetailStack.Navigator screenOptions={{
    headerShown: true,
    headerTitle: null,
    headerTransparent: false,
    headerTintColor: '#666',
    headerPressColorAndroid: '#666',
    headerLeft: () => (
      <Button appearance='ghost'  status='basic'  size='giant' accessoryLeft={LeftBackButton} onPress={() => navigation.goBack()}></Button>
    ),
  }}>
    <UserDetailStack.Screen name='UserDetail' component={UserDetail}></UserDetailStack.Screen>
  </UserDetailStack.Navigator>
)


/* Profile Screen Stack Options */
const UserStack = createStackNavigator();
const UserStackScreen = ({navigation}) => (
  <UserStack.Navigator screenOptions={{
    headerShown: false,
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


/* Event Detail Screen Stack Options */
const EventOrganizationDetailStack = createStackNavigator();
const EventOrganizationStackScreen = ({navigation}) => (
  <EventOrganizationDetailStack.Navigator screenOptions={{
    headerShown: false,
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



/* Change Password Screen Stack Options */
const ChangePhoneStack = createStackNavigator();

const ChangePhoneStackScreen = ({navigation}) => (
  <ChangePhoneStack.Navigator screenOptions={{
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
    <ChangePhoneStack.Screen name='ChangePhone' component={ChangePhone}></ChangePhoneStack.Screen>
  </ChangePhoneStack.Navigator>
)

export const HomeNavigateStacks = (): React.ReactElement => (
  <NavigationContainer>
    <BottomTab.Navigator
    tabBar={props => <HomeBottomNavigation {...props} />}>
      <BottomTab.Screen name='Home' component={HomeStackScreen}></BottomTab.Screen>
      <BottomTab.Screen name='EventOrganizationDetail' component={EventOrganizationStackScreen}></BottomTab.Screen>
      <BottomTab.Screen name='User' component={UserStackScreen}></BottomTab.Screen>
      <BottomTab.Screen name='UserDetail' component={UserDetailStackScreen}></BottomTab.Screen>
      <BottomTab.Screen name='ChangePhone' component={ChangePhoneStackScreen}></BottomTab.Screen>
    </BottomTab.Navigator>
  </NavigationContainer>
  );
  

