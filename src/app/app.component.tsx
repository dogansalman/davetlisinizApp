import React from 'react';
import { AppearanceProvider } from 'react-native-appearance';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ApplicationProvider, IconRegistry } from '@ui-kitten/components';
import { EvaIconsPack } from '@ui-kitten/eva-icons';
import { AppNavigator } from '../navigation/app.navigator';
import * as eva from '@eva-design/eva';
import {AppIconsPack} from './app-icon-pack';
import SafeAreaView from 'react-native-safe-area-view';
import {StatusBar, View} from 'react-native';

export const App = (): React.ReactElement => {

  return (
    <React.Fragment>
      <IconRegistry icons={[EvaIconsPack, AppIconsPack]}/>
      <AppearanceProvider>
      <ApplicationProvider {...eva} theme={eva.light}>
        <SafeAreaProvider>
          <View>
            <StatusBar></StatusBar>
          </View>
          <AppNavigator/>
        </SafeAreaProvider>
      </ApplicationProvider>
      </AppearanceProvider>
    </React.Fragment>
  );
  console.disableYellowBox = true;
};
