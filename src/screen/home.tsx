import React from 'react';
import { Training } from '../model/data';
import { Tab,TabBar} from '@ui-kitten/components';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { ProductListScreen } from './product-list.component';

const data: Training[] = [
  Training.basketball(),
  Training.running(),
  Training.workout(),
];

const ProductsTabBar = ({ navigation, state }): React.ReactElement => {

  const onTabSelect = (index: number): void => {
    navigation.navigate(state.routeNames[index]);
  };

  const renderTab = (route: string): React.ReactElement => (
    <Tab
      key={route}
      title={route.toUpperCase()}
    />
  );

  return (
    <TabBar
      selectedIndex={state.index}
      onSelect={onTabSelect}>
      {state.routeNames.map(renderTab)}
    </TabBar>
  );
};

const TopTabs = createMaterialTopTabNavigator();

export default class Home extends React.Component  {
  render() {
  return (
    <TopTabs.Navigator tabBar={(props) => <ProductsTabBar {...props}/>}>
        <TopTabs.Screen name='Tümü' component={ProductListScreen}/>
        <TopTabs.Screen name='davetlerim' component={ProductListScreen}/>
        <TopTabs.Screen name='katilimlarim' component={ProductListScreen}/>
     </TopTabs.Navigator>
    )
  }
}
