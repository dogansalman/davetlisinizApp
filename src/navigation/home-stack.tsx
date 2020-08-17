import * as React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'
import {HomeBottomNavigation} from './app-tab.navigration'
import {Home} from '../screen/home'
import {User} from '../screen/user';
import {Button, Icon} from '@ui-kitten/components';
import { BottomTabNavigationOptions, createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import {MenuIcon, LeftBackButton} from '../components/icons';
import {EventOrganizationDetail} from '../screen/event-organization';
const BottomTab = createBottomTabNavigator();

/* Home Screen Stack Options */
const HomeStack = createStackNavigator();
const HomeStackScreen = ({navigation}) => (
  <HomeStack.Navigator screenOptions={{
    headerShown: false,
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

export const HomeNavigateStacks = (): React.ReactElement => (
  <NavigationContainer>
    <BottomTab.Navigator
    tabBar={props => <HomeBottomNavigation {...props} />}>
      <BottomTab.Screen name='Home' component={HomeStackScreen}></BottomTab.Screen>
      <BottomTab.Screen name='EventOrganizationDetail' component={EventOrganizationStackScreen}></BottomTab.Screen>
      <BottomTab.Screen name='User' component={UserStackScreen}></BottomTab.Screen>
    </BottomTab.Navigator>
  </NavigationContainer>
  );
  

