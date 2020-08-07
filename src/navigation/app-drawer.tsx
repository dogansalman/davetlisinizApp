import React from 'react';
import {ImageBackground, ScrollView, StyleSheet, View} from 'react-native';
import {Divider, Drawer, DrawerItem, Icon, Text} from '@ui-kitten/components';
import { CloseIcon, PersonIcon, BellIcon,HomeIcon, ForwardIcon, CornerLeftIcon, RegisterIcon, EmailIcon } from '../components/icons'
import {
  DrawerItemList,
} from '@react-navigation/drawer';


const Header = (props) => (
  <React.Fragment>
    <ImageBackground
      style={[props.style, styles.header]}
      source={require('../assets/images/logo2.png')}
    />
    <Divider/>
  </React.Fragment>
);
export const DrawerThemingShowcase = ({props}) => {
  const [selectedIndex, setSelectedIndex] = React.useState(null);

  return (
    <View style={styles.container}>
      <ScrollView>
        <Drawer
          header={Header}
          selectedIndex={selectedIndex}
          onSelect={index => setSelectedIndex(index)}>

          <DrawerItem
            title="Close drawer"
            onPress={() => props.navigation.closeDrawer()}
          />
          <DrawerItem
            title='Davetlimsiniz'
            accessoryLeft={HomeIcon}
            accessoryRight={ForwardIcon}
            onPress={() => props.navigation.navigate("Home")}
          />
          <DrawerItem
            title='Login'
            accessoryLeft={PersonIcon}
            accessoryRight={ForwardIcon}
            onPress={() => props.navigation.navigate("Login")}
          />
          <DrawerItem
            title='Davetiyelerim'
            accessoryLeft={EmailIcon}
            accessoryRight={ForwardIcon}
          />
          <DrawerItem
            title='Kayit'
            accessoryLeft={RegisterIcon}
            accessoryRight={ForwardIcon}
            onPress={() => props.navigation.navigate("Signup")}
          />
          <DrawerItem
            title='Profile'
            accessoryLeft={PersonIcon}
            accessoryRight={ForwardIcon}
            onPress={() => props.navigation.navigate("User")}
          />
        </Drawer>
      </ScrollView>
      <View style={styles.footerContainer}>
        <Drawer>
          <DrawerItem
          title='Cikis'
          accessoryLeft={CornerLeftIcon}
          ></DrawerItem>
        </Drawer>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    height: 128,
    flexDirection: 'row',
    alignItems: 'center',
  },
  container: {
    paddingTop: 20,
    flex: 1,
  },
  footerContainer: {
    padding: 20,
  },
});
