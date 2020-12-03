import React from 'react';
import { Tab,TabBar} from '@ui-kitten/components';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { EventList } from './event-list.component';
import LoaderContext from '../components/loader-context';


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
      style={{height:50}}
      onSelect={onTabSelect}>
      {state.routeNames.map(renderTab)}
    </TabBar>
  );
};



const TopTabs = createMaterialTopTabNavigator();

export default class Home extends React.Component  {
  static contextType = LoaderContext;

  constructor(props) {
    super(props)
    this.state = {
      events: []
    }

    // props.navigation.addListener('focus', e => { 
    //   //this.context.setVisible({visible: false});
    // })
  }

  // Hide spinner loader
  // componentDidMount() {
  //  // this.context.setVisible({visible: false})
  // }

  render() {

  return (
    <TopTabs.Navigator tabBar={(props) => <ProductsTabBar {...props}/>}>
        <TopTabs.Screen name='davetlerim'  component={EventList}/>
        <TopTabs.Screen name='katilimlarim' component={EventList}/>
     </TopTabs.Navigator>
    )
  }
}
