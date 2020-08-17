import React from 'react';
import { BottomNavigation, BottomNavigationTab, Divider } from '@ui-kitten/components';
import { ColorPaletteIcon, LayoutIcon, StarOutlineIcon } from '../components/icons';
import { View } from 'react-native';

export const HomeBottomNavigation = (props): React.ReactElement => {

  const onSelect = (index: number): void => {
    props.navigation.navigate(props.state.routeNames[index]);
  };

  return (
      <View>
          <Divider/>
          <BottomNavigation
          appearance='noIndicator'
          selectedIndex={props.state.index}
          onSelect={onSelect}>
            <BottomNavigationTab
                title='Davetlimsiniz'
                icon={LayoutIcon}
            />
            <BottomNavigationTab
                title='Bildirimler'
                icon={StarOutlineIcon}
            />
            <BottomNavigationTab
                  title='Profile'
                  icon={ColorPaletteIcon}
              />
        </BottomNavigation>
      </View>
  );
};

