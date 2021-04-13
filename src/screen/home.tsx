import React from 'react';
import { Tab,TabBar} from '@ui-kitten/components';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { EventList } from './event-list.component';

const ProductsTabBar = ({ navigation, state }): React.ReactElement => {
  const onTabSelect = (index: number): void => {
    navigation.navigate(state.routeNames[index]);
  };

  const renderTab = (route: string): React.ReactElement => (
    <Tab
      delayPressIn={0}
      key={route}
      title={route.toUpperCase()}
    />
  );

  return (
    <TabBar
      selectedIndex={state.index}
      style={{height:60}}
      onSelect={onTabSelect}>
      {state.routeNames.map(renderTab)}
    </TabBar>
  );
};

const TopTabs = createMaterialTopTabNavigator();

export const  Home = ({navigation}) =>  {
  return (
    <TopTabs.Navigator tabBar={(props) => <ProductsTabBar {...props}/>}>
        <TopTabs.Screen name='davetlerim'  component={EventList}/>
        <TopTabs.Screen name='katilimlarim' component={EventList}/>
    </TopTabs.Navigator>
    )
}


export default Home;