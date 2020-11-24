import React, {useContext} from 'react';
import { BottomNavigation, BottomNavigationTab, Divider } from '@ui-kitten/components';
import { PersonIcon, LayoutIcon, BellIcon } from '../components/icons';
import { View } from 'react-native';
import LoaderContext from "../components/loader-context";


export const HomeBottomNavigation = (props): React.ReactElement => {

  
  const context = useContext(LoaderContext)
  
  const onSelect = (index: number): void => {
    if(index == props.state.index) return;
    context.setVisible({visible: true});
    props.navigation.navigate(props.state.routeNames[index]);
  };

  /* TabBar show only on */
  if(props.state.index > 2) return null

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

