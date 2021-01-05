import React from 'react';
import { BottomNavigation, BottomNavigationTab, Divider } from '@ui-kitten/components';
import { PersonIcon, LayoutIcon, BellIcon } from '../components/icons';
import { View } from 'react-native';

export const HomeBottomNavigation = (props): React.ReactElement => {
  
  const onSelect = (index: number): void => {
    console.log(props.state.routeNames[index]);
    if(index == props.state.index) return;
    props.navigation.navigate(props.state.routeNames[index]);
  };

  /* TabBar show only on */
  if(props.state.index > 2) return null

  return (
      <View>
          <Divider/>
          <BottomNavigation
          indicatorStyle={{backgroundColor: '#EE5253', height: 5}}
          selectedIndex={props.state.index}
          onSelect={onSelect}>
            <BottomNavigationTab
                title='Davetlimsiniz'
                icon={LayoutIcon}
            />
            <BottomNavigationTab
                title='Bildirimler'
                icon={BellIcon}
            />
            <BottomNavigationTab
                  title='Profile'
                  icon={PersonIcon}
              />
        </BottomNavigation>
      </View>
  );
};

