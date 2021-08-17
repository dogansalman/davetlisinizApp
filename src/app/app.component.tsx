import React, {useEffect, useContext, } from "react";
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ApplicationProvider, IconRegistry } from '@ui-kitten/components';
import { EvaIconsPack } from '@ui-kitten/eva-icons';
import { AppNavigator } from '../navigation/app.navigator';
import * as eva from '@eva-design/eva';
import {AppIconsPack} from './app-icon-pack';
import {StatusBar, Platform, TextInput} from 'react-native';
import { appTheme} from './app-theme';
import Toast from 'react-native-toast-message';
import { LoaderProvider } from '../components/loader-context';
import {SpinnerLoader} from '../components/spinnerloader';
import {UserProfileProvider} from '../components/profile-context';
import { LogBox } from 'react-native';
import { ActionSheetProvider } from '@expo/react-native-action-sheet'
import * as Updates from 'expo-updates';
import { showToastr } from "../services/toastr";
import { LoaderContext } from "../components/loader-context";
import { requestTrackingPermissionsAsync } from 'expo-tracking-transparency';
import * as Notifications from 'expo-notifications';
//import Constants from 'expo-constants';
import * as ExpoAdsAdmob from 'expo-ads-admob';

import { Text } from 'react-native';
  
  /* Disable font scaling  */
  if ((Text as any).defaultProps == null) (Text as any).defaultProps = {};
  (Text as any).defaultProps.allowFontScaling = false; 

  if ((TextInput as any).defaultProps == null) (TextInput as any).defaultProps = {};
  (TextInput as any).defaultProps.allowFontScaling = false; 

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




export const App = (): React.ReactElement => {

  const registerForPushNotificationsAsync = async () => {
    
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;
      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }
      if (finalStatus !== 'granted') {
        alert('Failed to get push token for push notification!');
        return;
      }

    // if (Constants.isDevice) {
    //   const { status: existingStatus } = await Notifications.getPermissionsAsync();
    //   let finalStatus = existingStatus;
    //   if (existingStatus !== 'granted') {
    //     const { status } = await Notifications.requestPermissionsAsync();
    //     finalStatus = status;
    //   }
    //   if (finalStatus !== 'granted') {
    //     alert('Failed to get push token for push notification!');
    //     return;
    //   }
    // } else {
    //   alert('Must use physical device for Push Notifications');
    // }
  
    if (Platform.OS === 'android') {
      Notifications.setNotificationChannelAsync('default', {
        name: 'default',
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#FF231F7C',
      });
    }
    };


  const {setVisible} = useContext(LoaderContext)

  /* Get new updates  */
  useEffect(() => {
    (async() => {
      
      // Get permission push notifications
      await registerForPushNotificationsAsync();

      // get tracking permissions
      await requestTrackingPermissionsAsync();

      const reqAdmob = await ExpoAdsAdmob.getPermissionsAsync();

      if(reqAdmob.status != 'granted') await ExpoAdsAdmob.requestPermissionsAsync();

      if(__DEV__) return;
      try {
        
        const update = await Updates.checkForUpdateAsync();
        if (update.isAvailable) {
          setVisible(true)
          showToastr('Yeni güncelleme alınıyor.', 'success')
          await Updates.fetchUpdateAsync();
          await Updates.reloadAsync();
        }
      } catch (e) {
        showToastr('Güncelleme alınamadı. Yeniden deneyin.', 'error')
      }
    })()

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
