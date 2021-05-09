import React, { useState, useEffect, useRef } from "react";
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ApplicationProvider, IconRegistry } from '@ui-kitten/components';
import { EvaIconsPack } from '@ui-kitten/eva-icons';
import { AppNavigator } from '../navigation/app.navigator';
import * as eva from '@eva-design/eva';
import {AppIconsPack} from './app-icon-pack';
import {StatusBar, Platform} from 'react-native';
import { SplashImage } from '../components/splash-image.component';
import { AppLoading, LoadFontsTask, Task } from './app-loading.component';
import { appTheme} from './app-theme';
import Toast from 'react-native-toast-message';
import { LoaderProvider } from '../components/loader-context';
import {SpinnerLoader} from '../components/spinnerloader';
import {UserProfileProvider} from '../components/profile-context';
import { LogBox } from 'react-native';
import { ActionSheetProvider } from '@expo/react-native-action-sheet'
import * as Notifications from "expo-notifications";
import * as Permissions from "expo-permissions";
import Constants from "expo-constants";


Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
  handleSuccess: async () => alert('handle success notification'),
  handleError: async () => alert('handle error notification'),
});


/*
 * Will warn because container view is ScrollView that contains 3 List components inside.
 * Better workaround depends on the user needs.
 */
LogBox.ignoreLogs([
  'VirtualizedLists should never be nested inside plain ScrollViews',
   'Setting a timer',
   'Non-serializable values were found in the navigation >state',
   'Setting a timer',
   'Remote debugger']);
LogBox.ignoreAllLogs(true);




async function registerForPushNotificationsAsync() {
  let token;
  if (Constants.isDevice) {
    const { status: existingStatus } = await Permissions.getAsync(
      Permissions.NOTIFICATIONS
    );
    let finalStatus = existingStatus;
    if (existingStatus !== "granted") {
      const { status } = await Permissions.askAsync(Permissions.NOTIFICATIONS);
      finalStatus = status;
    }
    if (finalStatus !== "granted") {
      alert("Failed to get push token for push notification!");
      return;
    }
    token = (await Notifications.getDevicePushTokenAsync()).data;
    console.log(token);
  } else {
    alert("Must use physical device for Push Notifications");
  }

  if (Platform.OS === "android") {
    Notifications.setNotificationChannelAsync("default", {
      name: "default",
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: "#FF231F7C",
    });
  }

  return token;
}

const loadingTasks: Task[] = [
  // Should be used it when running Expo.
  // In Bare RN Project this is configured by react-native.config.js
  () => LoadFontsTask({
    'opensans-regular': require('../assets/fonts/opensans-regular.ttf'),
    'roboto-regular': require('../assets/fonts/roboto-regular.ttf'),
  })
];

const onResponseReceived2 = async (response) => {
  alert('calisti2');
};
Notifications.addNotificationResponseReceivedListener(onResponseReceived2);

export const App = (): React.ReactElement => {

  const notificationListener = useRef();
  const responseListener = useRef();



  useEffect(() => {

    registerForPushNotificationsAsync();    
       // This listener is fired whenever a notification is received while the app is foregrounded
       notificationListener.current = Notifications.addNotificationReceivedListener(notification => {
        alert('test1')
      });
  
      // This listener is fired whenever a user taps on or interacts with a notification (works when app is foregrounded, backgrounded, or killed)
      responseListener.current = Notifications.addNotificationResponseReceivedListener(response => {
        alert('test2')
      });

      return () => {
        Notifications.removeNotificationSubscription(notificationListener);
        Notifications.removeNotificationSubscription(responseListener);
      };
  }, [])
  return (    
    <React.Fragment>
      <IconRegistry icons={[EvaIconsPack, AppIconsPack]}/>
      <ApplicationProvider {...eva} theme={{...eva.light, ...appTheme}}>
      <ActionSheetProvider>
        <SafeAreaProvider>
            <StatusBar></StatusBar>
            <UserProfileProvider>
              <LoaderProvider>   
                  <SpinnerLoader></SpinnerLoader>
                  <AppNavigator/>
              </LoaderProvider>
              </UserProfileProvider>
            <Toast ref={(ref) => Toast.setRef(ref)} />
        </SafeAreaProvider>
        </ActionSheetProvider>
      </ApplicationProvider>
    </React.Fragment>
  );
};

const Splash = ({ loading }): React.ReactElement => (
  <SplashImage
    loading={loading}
    source={require('../assets/images/image-splash.png')}
  />
);

export default (): React.ReactElement => (
  <AppLoading
    tasks={loadingTasks}
    placeholder={Splash}>
    {props => <App {...props}/>}
  </AppLoading>
);