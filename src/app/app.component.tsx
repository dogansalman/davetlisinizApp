import React, {useEffect} from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ApplicationProvider, IconRegistry } from '@ui-kitten/components';
import { EvaIconsPack } from '@ui-kitten/eva-icons';
import { AppNavigator } from '../navigation/app.navigator';
import * as eva from '@eva-design/eva';
import {AppIconsPack} from './app-icon-pack';
import {StatusBar} from 'react-native';
import { SplashImage } from '../components/splash-image.component';
import { AppLoading, LoadFontsTask, Task } from './app-loading.component';
import { appTheme} from './app-theme';
import Toast from 'react-native-toast-message';
import { LoaderProvider } from '../components/loader-context';
import {SpinnerLoader} from '../components/spinnerloader';
import {UserProfileProvider} from '../components/profile-context';
import NetInfo from '@react-native-community/netinfo';
import { LogBox } from 'react-native';
import { showToastr } from '../services/toastr';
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


const loadingTasks: Task[] = [
  // Should be used it when running Expo.
  // In Bare RN Project this is configured by react-native.config.js
  () => LoadFontsTask({
    'opensans-regular': require('../assets/fonts/opensans-regular.ttf'),
    'roboto-regular': require('../assets/fonts/roboto-regular.ttf'),
  })
];

export const App = (): React.ReactElement => {
  
  /* Listening network connection  */
  useEffect(() => {
      const unsubscribe = NetInfo.addEventListener(state => {
          console.log("Connection type", state.type);
          console.log("Is connected?", state.isConnected);
          setTimeout(()=> {
            showToastr('Bağlantınızı kontrol ediniz.', 'info');
          }, 2000)
          
      });
      return unsubscribe();
  }, []);

  
  return (    
    <React.Fragment>
      <IconRegistry icons={[EvaIconsPack, AppIconsPack]}/>
      <ApplicationProvider {...eva} theme={{...eva.light, ...appTheme}}>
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