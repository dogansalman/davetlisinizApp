import * as React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'
import {HomeBottomNavigation} from './app-tab.navigration'
import Home from '../screen/home'
import {User} from '../screen/user';
import UserDetail from '../screen/user-detail'
import ChangePhone from '../screen/change-phone';
import ChangeEmail from '../screen/change-email';
import {Button, Icon} from '@ui-kitten/components';
import {createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import {MenuIcon, LeftBackButton, LogoIcon} from '../components/icons';
import {EventOrganizationDetail} from '../screen/event-organization';
import ActionBarImage from '../components/actionbar-image';
import { TabBar } from 'react-native-tab-view'
import PhoneAuthScreen from '../screen/phone'

const BottomTab = createBottomTabNavigator(

);


/* Home Screen Stack */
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


/* User Detail Screen Stack */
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


/* Profile Screen Stack */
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
    )
  }}>
  <UserStack.Screen name='User' component={User}></UserStack.Screen>
  </UserStack.Navigator>
)


/* Event Detail Screen Stack */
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




/* Change Password Screen Stack */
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
    <ChangePhoneStack.Screen name='ChangePhone' options={(navigation) => ({
      tabBarVisible: false
    })} component={ChangePhone}></ChangePhoneStack.Screen>
  </ChangePhoneStack.Navigator>
)


/* Change Email Screen Stack */
const ChangeEmailStack = createStackNavigator();
const changeEmailStackScreen = ({navigation}) => (
  <ChangeEmailStack.Navigator screenOptions={{
    headerShown: true,
    headerTitle: null,
    headerTransparent: false,
    headerTintColor: '#666',
    headerPressColorAndroid: '#666',
    animationEnabled: true,
    headerLeft: () => (
      <Button appearance='ghost'  status='basic'  size='giant' accessoryLeft={LeftBackButton} onPress={() => navigation.goBack()}></Button>      
    ),
    headerBackImage: () => <Icon name='arrow-forward-outline'></Icon>
  }}>
    <ChangeEmailStack.Screen name='ChangeEmail' component={ChangeEmail}></ChangeEmailStack.Screen>
  </ChangeEmailStack.Navigator>
)

/* Change PHONE FIREBASE AUTH Screen Stack */
const PhoneStack = createStackNavigator();
const PhoneStackScreen = ({navigation}) => (
  <PhoneStack.Navigator screenOptions={{
    headerShown: true,
    headerTitle: null,
    headerTransparent: false,
    headerTintColor: '#666',
    headerPressColorAndroid: '#666',
    animationEnabled: true,
    headerLeft: () => (
      <Button appearance='ghost'  status='basic'  size='giant' accessoryLeft={LeftBackButton} onPress={() => navigation.goBack()}></Button>      
    ),
    headerBackImage: () => <Icon name='arrow-forward-outline'></Icon>
  }}>
    <PhoneStack.Screen name='ChangeEmail' component={PhoneAuthScreen}></PhoneStack.Screen>
  </PhoneStack.Navigator>
)


export const HomeNavigateStacks = (): React.ReactElement => (

  
  <NavigationContainer>
    <BottomTab.Navigator
    tabBar={props => <HomeBottomNavigation {...props} />}>
      <BottomTab.Screen name='Home'  component={HomeStackScreen}></BottomTab.Screen>
      <BottomTab.Screen name='EventOrganizationDetail' component={EventOrganizationStackScreen}></BottomTab.Screen>
      <BottomTab.Screen name='User' component={UserStackScreen}></BottomTab.Screen>
      <BottomTab.Screen name='UserDetail' options={{tabBarVisible:false}} component={UserDetailStackScreen}></BottomTab.Screen>
      {/* <BottomTab.Screen name='ChangePhone'  component={ChangePhoneStackScreen}></BottomTab.Screen> */}
      <BottomTab.Screen  name='ChangeEmail' component={changeEmailStackScreen}></BottomTab.Screen>
      <BottomTab.Screen  name='ChangePhone' component={PhoneStackScreen}></BottomTab.Screen>
    </BottomTab.Navigator>
  </NavigationContainer>
  );
  

