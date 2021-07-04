import React from 'react';

import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { EventList } from './event-list.component';
import {SafeAreaView } from 'react-native'

const TopTabs = createMaterialTopTabNavigator();
export const  Home = ({navigation}) =>  {
  return (
    <SafeAreaView  style={{flex:1}}>
      <TopTabs.Navigator
        tabBarOptions={{
          allowFontScaling: false,
          activeTintColor: '#EE5253',
          inactiveTintColor: '#EE5253',
          style: {
            backgroundColor: '#fff',
            height:50
          },
          labelStyle: {
            fontWeight: 'bold',
            textAlign: 'center',
          },
          indicatorStyle: {
            borderBottomColor: '#EB494A',
            backgroundColor:'#E04041',
            borderBottomWidth: 2,
          },
        }}
      >
          <TopTabs.Screen name='katilimlarim' component={EventList}/>
          <TopTabs.Screen name='davetlerim' component={EventList}/>
          
      </TopTabs.Navigator>
    </SafeAreaView>
    )
}

export default Home;