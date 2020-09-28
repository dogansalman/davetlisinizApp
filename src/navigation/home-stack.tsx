import * as React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'
import {HomeBottomNavigation} from './app-tab.navigration'
import Home from '../screen/home'
import User from '../screen/auth-user/user';
import UserDetail from '../screen/auth-user/user-detail'
import {Button, Icon} from '@ui-kitten/components';
import {createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import {MenuIcon, LeftBackButton, LogoIcon, CloseIcon, CloseXIcon, PersonIcon, SettingForkIcon} from '../components/icons';
import {EventOrganizationDetail} from '../screen/events/event-organization';
import ActionBarImage from '../components/actionbar-image';
import ChangePhone from '../screen/auth-user/change-phone';
import ChangePass from '../screen/auth-user/change-pass';
import Settings from '../screen/auth-user/setting';
import Verification from '../screen/auth-user/verification';


import ImageView from '../screen/image-view';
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
    headerRight: () => (
      <Button appearance='ghost'  status='basic'  size='giant' accessoryRight={SettingForkIcon} onPress={() => navigation.navigate('Settings')}></Button>
    )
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


/* Verification Screen Stack */
const VerificationStack = createStackNavigator();
const VerificationStackScreen = ({navigation}) => (
  <VerificationStack.Navigator screenOptions={{
    headerShown: false,
    headerTitle: null,
    headerTransparent: true,
    headerTintColor: '#666',
    headerPressColorAndroid: '#666',
    headerLeft: () => (
      <Button appearance='ghost'  status='basic'  size='giant' accessoryLeft={LeftBackButton} onPress={() => navigation.goBack()}></Button>
    ),
    
    headerBackImage: () => <Icon name='arrow-forward-outline'/>,
  }}>
    <VerificationStack.Screen name='verification' component={Verification}></VerificationStack.Screen>
  </VerificationStack.Navigator>
)

/* Change Phone Screen Stack */
const ChangePhoneStack = createStackNavigator();
const ChangePhoneStackScreen = ({navigation}) => (
  <ChangePhoneStack.Navigator screenOptions={{
    headerShown: true,
    headerTitle: 'Gsm Numaranısı Değiştir',
    headerTransparent: true,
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


/* Change Password Screen Stack */
const ChangePassStack = createStackNavigator();
const ChangePassStackScreen = ({navigation}) => (
  <ChangePassStack.Navigator screenOptions={{
    headerShown: true,
    headerTitle: 'Şifre Değiştir',
    headerTransparent: true,
    headerTintColor: '#666',
    headerPressColorAndroid: '#666',
    headerLeft: () => (
      <Button appearance='ghost'  status='basic'  size='giant' accessoryLeft={LeftBackButton} onPress={() => navigation.goBack()}></Button>
    ),
    
    headerBackImage: () => <Icon name='arrow-forward-outline'/>,
  }}>
    <ChangePassStack.Screen name='ChangePass' component={ChangePass}></ChangePassStack.Screen>
  </ChangePassStack.Navigator>
)


/* Change Password Screen Stack */
const SettingStack = createStackNavigator();
const SettingStackScreen = ({navigation}) => (
  <SettingStack.Navigator screenOptions={{
    headerShown: true,
    headerTitle: null,
    headerTransparent: true,
    headerTintColor: '#666',
    headerPressColorAndroid: '#666',
    headerLeft: () => (
      <Button appearance='ghost'  status='basic'  size='giant' accessoryLeft={LeftBackButton} onPress={() => navigation.goBack()}></Button>
    ),
    
    headerBackImage: () => <Icon name='arrow-forward-outline'/>,
  }}>
    <SettingStack.Screen name='Settings' component={Settings}></SettingStack.Screen>
  </SettingStack.Navigator>
)


/* ImageView Screen Stack */
const ImageViewStack = createStackNavigator();
const ImageViewStackScreen = ({navigation}) => (
  <ImageViewStack.Navigator screenOptions={{
    headerShown: true,
    headerTitle: null,
    headerTransparent: true,
    headerTintColor: '#fff',
    headerPressColorAndroid: '#fff',
    headerRight: () => (
      <Button appearance='ghost'  status='basic'  size='giant' accessoryLeft={CloseIcon} onPress={() => navigation.goBack()}></Button>
    ),
    headerBackImage: () => <Icon name='arrow-forward-outline'/>,
  }}>
    <ImageViewStack.Screen name='ImageView' component={ImageView}></ImageViewStack.Screen>
  </ImageViewStack.Navigator>
)




export const HomeNavigateStacks = (): React.ReactElement => (
  <NavigationContainer>
    <BottomTab.Navigator
    tabBar={props => <HomeBottomNavigation {...props} />}>
      <BottomTab.Screen name='Home'  component={HomeStackScreen}></BottomTab.Screen>
      <BottomTab.Screen name='EventOrganizationDetail' component={EventOrganizationStackScreen}></BottomTab.Screen>
      <BottomTab.Screen name='User' component={UserStackScreen}></BottomTab.Screen>
      <BottomTab.Screen name='UserDetail' options={{tabBarVisible:false}} component={UserDetailStackScreen}></BottomTab.Screen>
      <BottomTab.Screen name='Verification' component={VerificationStackScreen}></BottomTab.Screen>
      <BottomTab.Screen name='ChangePhone' component={ChangePhoneStackScreen}></BottomTab.Screen>
      <BottomTab.Screen name='ImageView' component={ImageViewStackScreen}></BottomTab.Screen>
      <BottomTab.Screen name='ChangePass' component={ChangePassStackScreen}></BottomTab.Screen>
      <BottomTab.Screen name='Settings' component={SettingStackScreen}></BottomTab.Screen>
    </BottomTab.Navigator>
  </NavigationContainer>
  );
  


  const VerificationStacks = createStackNavigator()
  export const VerificationWithStack = (): React.ReactElement => (
      <NavigationContainer>
        <VerificationStacks.Navigator headerMode="none">
          <VerificationStacks.Screen name="Verification" component={VerificationStackScreen} />
          <VerificationStacks.Screen name="ChangePhone" component={ChangePhoneStackScreen} />
        </VerificationStacks.Navigator>
      </NavigationContainer>
  )