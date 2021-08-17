import React, {useEffect, useState} from 'react'
import {NavigationContainer} from '@react-navigation/native'
import {createStackNavigator} from '@react-navigation/stack'
import Login from '../screen/auth-user/login'
import SingUpScreen from '../screen/auth-user/signup';
import ForgotPassScreen from '../screen/auth-user/forgot-pass';
import {IntoScreen} from '../screen/into';
import {Icon} from '@ui-kitten/components';
import { View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';  

const Stack = createStackNavigator()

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
    <SignUpStack.Screen name='Signup' component={SingUpScreen}></SignUpStack.Screen>
  </SignUpStack.Navigator>
)

/* Forgot Passoword Screen Stack Options */
const ForgotPassStack = createStackNavigator();
const ForgotPassStackScreen = ({navigation}) => (
  <ForgotPassStack.Navigator screenOptions={{
    headerShown: false,
    headerTitle: null,
  }}>
    <ForgotPassStack.Screen name='Forgot' component={ForgotPassScreen}></ForgotPassStack.Screen>
  </ForgotPassStack.Navigator>
)

export default function SignOutStack() {  

  const [screenName, setScreenName] = useState(null);

  useEffect(() => {
    AsyncStorage.getItem("@applaunched992").then(launched => {
      setScreenName(launched ? 'Login' : 'Intro')
    })
  }, [])


  /** NavigationContainer with initial route Intro or Login Screen */
  const Layout = (initialRouteName) => {
    if (initialRouteName !== null) {
      return (
        <NavigationContainer>
        <Stack.Navigator initialRouteName={initialRouteName} headerMode="none">
          <Stack.Screen name="Intro" component={IntoStackScreen} />
          <Stack.Screen name="Login" component={LoginStackScreen} />
          <Stack.Screen name="Signup" component={SignUpStackScreen} />
          <Stack.Screen name="Forgot" component={ForgotPassStackScreen} />
        </Stack.Navigator>
      </NavigationContainer>
      );
    } else {
      return (<View></View>);
    }
  }
  return( Layout(screenName) )
}