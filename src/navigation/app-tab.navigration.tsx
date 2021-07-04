import React, {useState, useEffect} from 'react';
import {Keyboard} from 'react-native';
import { BottomNavigation, BottomNavigationTab, Divider, Text, Icon } from '@ui-kitten/components';
import { PersonIcon, LayoutIcon} from '../components/icons';
import { View, StyleSheet } from 'react-native';
import {observeNotifications} from '../services/user-auth';

export const HomeBottomNavigation = (props): React.ReactElement => {

  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [unreadedNotification, setUnreadNotification] = useState(0);
  const [showBottomTab, setShowBottomTab] = useState(true)
  const onSelect = (index: number): void => {
    setSelectedIndex(index);

    if(index == props.state.index) return;
    props.navigation.navigate(props.state.routeNames[index]);
  };

  
  useEffect(() => {
    observeNotifications().onSnapshot(r => { 
      setUnreadNotification(r.docs.length);
    })

    Keyboard.addListener("keyboardDidShow", () => setShowBottomTab(false));
    Keyboard.addListener("keyboardDidHide", () => setShowBottomTab(true));

    return () => {}
  }, [])

  /* TabBar show only on */
  if(props.state.index > 2) return null

  return (
    showBottomTab && <View>
          <Divider/>
          <BottomNavigation 
            style={{height:65, alignItems:'flex-start'}}
            indicatorStyle={{backgroundColor: '#EE5253', height: 2}}
            selectedIndex={props.state.index}
            onSelect={onSelect}>

            <BottomNavigationTab
                title='Davetlerim'
                icon={LayoutIcon}>
                </BottomNavigationTab>
                <BottomNavigationTab
                  icon={(props) => (
                    <View>
                      {unreadedNotification > 0 && <View style={style.container}>
                        <Text style={style.badge}>{unreadedNotification}</Text>
                      </View>}
                      <View style={style.iconContainer}>
                          <Icon {...props} name="bell-outline" fill={selectedIndex == 1 ? "#EE5253" : '#8F9BB3'}/>
                          <Text style={{color: selectedIndex == 1 ? "#EE5253" : '#8F9BB3'}} category='c2'>Bildirimler</Text>
                        </View>
                    </View>
                  )}
                />
            <BottomNavigationTab title='Profile' icon={PersonIcon}/>
        </BottomNavigation>
      </View>
  );
};

const style = StyleSheet.create({
  container: {
    height: 20,
    width: 20,
    backgroundColor: "#EE5253",
    alignSelf:'center',
    alignContent:'center',
    alignItems:'center',
    borderRadius: 10,
    position: "absolute",
    right: 0,
  },
  badge: {
    color: "#fff", 
    justifyContent:'center',
    alignItems:'center',
    alignContent:'center', 
    alignSelf:'center', 
    textAlign: "center", 
    fontSize: 12, 
    fontWeight:'600',
    paddingTop:2,
    textAlignVertical:'center' 
  },
  iconContainer: {
    alignContent:'center',
    alignItems:'center'
  }
})