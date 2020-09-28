import * as React from 'react'
import {NavigationContainer} from '@react-navigation/native'
import {createStackNavigator} from '@react-navigation/stack'
import Login from '../screen/auth-user/login'
import Signup from '../screen/auth-user/signup';
import {Icon} from '@ui-kitten/components';
import Maps from '../screen/events/maps';

const Stack = createStackNavigator()

/* Login Screen Stack Options */
const LoginStack = createStackNavigator();
const LoginStackScreen = ({navigation}) => (
  <LoginStack.Navigator screenOptions={{
    headerShown: true,
    headerTransparent: true,
    title:null,
    headerBackImage: () => <Icon name='arrow-forward-outline'/>,
  }}>
    <LoginStack.Screen  name='Login' component={Login}></LoginStack.Screen>
  </LoginStack.Navigator>
)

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
    <MapStack.Screen name='ChangePhone' component={Maps}></MapStack.Screen>
  </MapStack.Navigator>
)

export default function SignOutStack() {
  return (
    <NavigationContainer>
      <Stack.Navigator headerMode="none">
        <Stack.Screen name="Login" component={LoginStackScreen} />
        <Stack.Screen name="Signup" component={SignUpStackScreen} />
        <Stack.Screen name='Map' component={MapStackScreen}></Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  )
}