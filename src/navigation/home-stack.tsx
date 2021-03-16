import * as React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'
import {HomeBottomNavigation} from './app-tab.navigration'
import {Button, Icon} from '@ui-kitten/components';

import {createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import {MenuIcon, LeftBackButton, CloseIcon, SettingForkIcon} from '../components/icons';


/* Screens */
import Home from '../screen/home'
import User from '../screen/auth-user/user';
import {UserDetail} from '../screen/auth-user/user-detail'
import {EventDetail} from '../screen/events/event-detail';
import ChangePhoneScreen from '../screen/auth-user/change-phone';
import ChangePassScreen from '../screen/auth-user/change-pass';
import Settings from '../screen/auth-user/setting';
import Verification from '../screen/auth-user/verification';
import Maps from '../screen/events/maps';
import {CreateEventScreen} from '../screen/events/create-event';
import ImageView from '../screen/image-view';
import {PlacesAutoComplete} from '../screen/places';
import {Contacts} from '../screen/events/contacts';
import {Notification} from '../screen/notification';
import {InvitationPublic} from '../screen/events/invitation-public';
import {PublicInvitationPlace} from '../screen/auth-user/public-invitation-place';
import {IntoScreen} from '../screen/into';


/* Into Sceen Stack */
const IntoStack = createStackNavigator();
const IntoStackScreen = ({navigation}) => (
  <IntoStack.Navigator screenOptions={{
    headerShown: true,
    headerTitle: null,
    headerTransparent: true,
    headerTintColor: '#fff',
    headerPressColorAndroid: '#fff',
  }}>
    <IntoStack.Screen name='Into' component={IntoScreen}></IntoStack.Screen>
  </IntoStack.Navigator>
)



/* Home Screen Stack */
const HomeStack = createStackNavigator();
const HomeStackScreen = ({navigation}) => (
  <HomeStack.Navigator screenOptions={{
    headerShown: true,
    headerTitle: null,
    headerTransparent: true,
    headerTintColor: '#fff',
    // headerStyle: {
    //   backgroundColor:'#EE5253'
    // },
    headerPressColorAndroid: '#fff',
    // headerLeft: () => (
    //   // <ActionBarImage></ActionBarImage>
    // ),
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
const EventDetailStack = createStackNavigator();
const EventOrganizationStackScreen = ({navigation}) => (
  <EventDetailStack.Navigator screenOptions={{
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
    <EventDetailStack.Screen name='EventDetail' component={EventDetail}></EventDetailStack.Screen>
  </EventDetailStack.Navigator>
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
    <ChangePhoneStack.Screen name='ChangePhone' component={ChangePhoneScreen}></ChangePhoneStack.Screen>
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
    <ChangePassStack.Screen name='ChangePass' component={ChangePassScreen}></ChangePassStack.Screen>
  </ChangePassStack.Navigator>
)


/* Create Event Screen Stack */
const CreateEventStack = createStackNavigator();
const CreateEventStackScreen = ({navigation}) => (
  <CreateEventStack.Navigator screenOptions={{
    headerShown: false,
    headerTitle: '',
    headerTransparent: false,
    headerTintColor: '#666',
    headerPressColorAndroid: '#666',
    headerLeft: () => (
      <Button appearance='ghost'  status='basic'  size='giant' accessoryLeft={LeftBackButton} onPress={() => navigation.goBack()}></Button>
    )
  }}>
    <CreateEventStack.Screen name='CreateEvent' component={CreateEventScreen}></CreateEventStack.Screen>
  </CreateEventStack.Navigator>
)


/* Setting Screen Stack */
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


/* Map Screen Stack */
const MapStack = createStackNavigator();
const MapStackScreen = ({navigation}) => (
  <MapStack.Navigator screenOptions={{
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
    <MapStack.Screen name='Map' component={Maps}></MapStack.Screen>
  </MapStack.Navigator>
)


/* Contact Screen Stack */
const ContactsStack = createStackNavigator();
const ContactsStackScreen = ({navigation}) => (
  <ContactsStack.Navigator screenOptions={{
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
    <ContactsStack.Screen name='Contacts' component={Contacts}></ContactsStack.Screen>
  </ContactsStack.Navigator>
)

/* Public Invitation Screen Stack */
const InvitationPublicStack = createStackNavigator();
const InvitationPublicStackScreen = ({navigation}) => (
  <InvitationPublicStack.Navigator screenOptions={{
    headerShown: true,
    headerTitle: null,
    headerTransparent: true,
    headerTintColor: '#666',
    headerPressColorAndroid: '#666',
    headerLeft: () => (
      <Button appearance='ghost'  status='basic'   size='giant' accessoryLeft={LeftBackButton} onPress={() => navigation.goBack()}></Button>
    ),
    
    headerBackImage: () => <Icon fill={'#fff'} name='arrow-forward-outline'/>,
  }}>
    <InvitationPublicStack.Screen name='InvitationPublic' component={InvitationPublic}></InvitationPublicStack.Screen>
  </InvitationPublicStack.Navigator>
)

/* Public Invitation Places Screen Stack */
const PublicInvitationPlaceStack = createStackNavigator();
const PublicInvitationPlaceStackScreen = ({navigation}) => (
  <PublicInvitationPlaceStack.Navigator screenOptions={{
    headerShown: false,
    headerTitle: null,
    headerTransparent: true,
    headerTintColor: '#666',
    headerPressColorAndroid: '#666',
    // headerLeft: () => (
    //   <Button appearance='ghost'  status='basic'  size='giant' accessoryLeft={LeftBackButton} onPress={() => navigation.goBack()}></Button>
    // ),
    
   // headerBackImage: () => <Icon name='arrow-forward-outline'/>,
  }}>
    <PublicInvitationPlaceStack.Screen name='PublicInvitationPlace' component={PublicInvitationPlace}></PublicInvitationPlaceStack.Screen>
  </PublicInvitationPlaceStack.Navigator>
)



/* Contact Screen Stack */
const NotificationStack = createStackNavigator();
const NotificationStackScreen = ({navigation}) => (
  <NotificationStack.Navigator screenOptions={{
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
    <NotificationStack.Screen name='Notification' component={Notification}></ NotificationStack.Screen>
  </NotificationStack.Navigator>
)


/* Google Places */
const GooglePlaces = createStackNavigator();
const GooglePlacesScreen = ({navigation}) => (
  <GooglePlaces.Navigator screenOptions={{
    headerShown: true,
    headerTitle: 'Konum Arayın',
    headerTransparent: true,
    headerTintColor: '#666',
    headerPressColorAndroid: '#666',
    headerLeft: () => (
      <Button appearance='ghost'  status='basic'  size='giant' accessoryLeft={LeftBackButton} onPress={() => navigation.goBack()}></Button>
    ),
    headerBackImage: () => <Icon name='arrow-forward-outline'/>,
  }}>
    <GooglePlaces.Screen name='Places' component={PlacesAutoComplete}></GooglePlaces.Screen>
  </GooglePlaces.Navigator>
)



const BottomTab = createBottomTabNavigator();
export const HomeNavigateStacks = (): React.ReactElement => (
  <NavigationContainer>
  <BottomTab.Navigator tabBar={props => <HomeBottomNavigation {...props} />}>
    <BottomTab.Screen name='Home'  component={HomeStackScreen}></BottomTab.Screen>
    <BottomTab.Screen name="Notification" component={NotificationStackScreen}></BottomTab.Screen>
    <BottomTab.Screen name='User' component={UserStackScreen}></BottomTab.Screen>
    <BottomTab.Screen name='UserDetail' options={{tabBarVisible:false}} component={UserDetailStackScreen}></BottomTab.Screen>
    <BottomTab.Screen name='EventDetail' component={EventOrganizationStackScreen}></BottomTab.Screen>
    <BottomTab.Screen name='InvitationPublic' component={InvitationPublicStackScreen}></BottomTab.Screen>
    <BottomTab.Screen name='PublicInvitationPlace' component={PublicInvitationPlaceStackScreen}></BottomTab.Screen>
    <BottomTab.Screen name='Contacts' component={ContactsStackScreen}></BottomTab.Screen>
    <BottomTab.Screen name='Verification' component={VerificationStackScreen}></BottomTab.Screen>
    <BottomTab.Screen name='ChangePhone' component={ChangePhoneStackScreen}></BottomTab.Screen>
    <BottomTab.Screen name='ImageView' component={ImageViewStackScreen}></BottomTab.Screen>
    <BottomTab.Screen name='ChangePass' component={ChangePassStackScreen}></BottomTab.Screen>
    <BottomTab.Screen name='Settings' component={SettingStackScreen}></BottomTab.Screen>
    <BottomTab.Screen name="Map" component={MapStackScreen}></BottomTab.Screen>
    <BottomTab.Screen name="CreateEvent" component={CreateEventStackScreen}></BottomTab.Screen>
    <BottomTab.Screen name="Places" component={GooglePlacesScreen}></BottomTab.Screen>
  </BottomTab.Navigator>
</NavigationContainer>
)

  
const VerificationStacks = createStackNavigator()
export const VerificationWithStack = (): React.ReactElement => (
  <NavigationContainer>
    <VerificationStacks.Navigator headerMode="none">
      <VerificationStacks.Screen name="Verification" component={VerificationStackScreen} />
      <VerificationStacks.Screen name="ChangePhone" component={ChangePhoneStackScreen} />
    </VerificationStacks.Navigator>
  </NavigationContainer>
)

const IntroStacks = createStackNavigator()
export const IntroWithStack = (): React.ReactElement => (
  <NavigationContainer>
    <IntroStacks.Navigator headerMode="none">
      <IntroStacks.Screen name="Intro" component={IntoStackScreen} />
    </IntroStacks.Navigator>
  </NavigationContainer>
)




  // /* Conditional Routing için kullanılabilir. Navigation listenerları aşağıdaki gibidir.  */
  // <BottomTab.Screen name="CreateEvent"    listeners={({ navigation, route }) => ({
  //   tabPress: e => {
  //     Prevent default action
  //     e.preventDefault();

  //     Do something with the `navigation` object
  //     navigation.navigate('AnotherPlace');
  //   },
  // })} component={CreateEventStackScreen}></BottomTab.Screen>