import React from 'react';
import { AppearanceProvider } from 'react-native-appearance';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ApplicationProvider, IconRegistry } from '@ui-kitten/components';
import { EvaIconsPack } from '@ui-kitten/eva-icons';
import { AppNavigator } from '../navigation/app.navigator';
import * as eva from '@eva-design/eva';
import {AppIconsPack} from './app-icon-pack';
import {StatusBar} from 'react-native';
// import { SplashImage } from '../components/splash-image.component';
// import { AppLoading, LoadFontsTask, Task } from './app-loading.component';
import { appTheme} from './app-theme';
import Toast from 'react-native-toast-message';
import { LoaderProvider } from '../components/loader-context';
import SpinnerLoader from '../components/spinnerloader';

// Disable setting timer warn
import { YellowBox } from 'react-native';
YellowBox.ignoreWarnings(['Setting a timer']);

// const loadingTasks: Task[] = [
//   // Should be used it when running Expo.
//   // In Bare RN Project this is configured by react-native.config.js
//   () => LoadFontsTask({
//     'opensans-regular': require('../assets/fonts/opensans-regular.ttf'),
//     'roboto-regular': require('../assets/fonts/roboto-regular.ttf'),
//   })
// ];

export const App = (): React.ReactElement => {
  return (    
    <React.Fragment>
      <IconRegistry icons={[EvaIconsPack, AppIconsPack]}/>
      <AppearanceProvider>
      <ApplicationProvider {...eva} theme={{...eva.light, ...appTheme}}>
        <SafeAreaProvider>
            <StatusBar></StatusBar>
            <LoaderProvider>   
              <SpinnerLoader></SpinnerLoader>
              <AppNavigator/>
          
            </LoaderProvider>
            <Toast ref={(ref) => Toast.setRef(ref)} />
        </SafeAreaProvider>
      </ApplicationProvider>
      </AppearanceProvider>
    </React.Fragment>
  );
};

// const Splash = ({ loading }): React.ReactElement => (
//   <SplashImage
//     loading={loading}
//     source={require('../assets/images/image-splash.png')}
//   />
// );

// export default (): React.ReactElement => (
//   <AppLoading
//     tasks={loadingTasks}
//     placeholder={Splash}>
//     {props => <App {...props}/>}
//   </AppLoading>
// );