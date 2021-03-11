import * as React from 'react'
import {NavigationContainer} from '@react-navigation/native'
import {createStackNavigator} from '@react-navigation/stack'
import Login from '../screen/auth-user/login'
import SingUpScreen from '../screen/auth-user/signup';
import ForgotPassScreen from '../screen/auth-user/forgot-pass';
import {Icon} from '@ui-kitten/components';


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
  return (
    <NavigationContainer>
      <Stack.Navigator headerMode="none">
        <Stack.Screen name="Login" component={LoginStackScreen} />
        <Stack.Screen name="Signup" component={SignUpStackScreen} />
        <Stack.Screen name="Forgot" component={ForgotPassStackScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  )
}