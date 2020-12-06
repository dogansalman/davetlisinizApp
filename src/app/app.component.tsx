import React from 'react';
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
import { UserProvider} from '../components/user-context';
import SpinnerLoader from '../components/spinnerloader';

// Disable setting timer warn
import { LogBox } from 'react-native';
LogBox.ignoreLogs(['Setting a timer']);
LogBox.ignoreLogs(['Remote debugger']);

const loadingTasks: Task[] = [
  // Should be used it when running Expo.
  // In Bare RN Project this is configured by react-native.config.js
  () => LoadFontsTask({
    'opensans-regular': require('../assets/fonts/opensans-regular.ttf'),
    'roboto-regular': require('../assets/fonts/roboto-regular.ttf'),
  })
];

export const App = (): React.ReactElement => {
  return (    
    <React.Fragment>
      <IconRegistry icons={[EvaIconsPack, AppIconsPack]}/>
      <ApplicationProvider {...eva} theme={{...eva.light, ...appTheme}}>
        <SafeAreaProvider>
            <StatusBar></StatusBar>
            <LoaderProvider>   
            <UserProvider>
              <SpinnerLoader></SpinnerLoader>
              <AppNavigator/>
            </UserProvider>
            </LoaderProvider>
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