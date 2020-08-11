import React from 'react';
import { ListRenderItemInfo, StyleSheet, View } from 'react-native';
import { Button, Card, List, Text, Layout, Divider } from '@ui-kitten/components';
import { ImageOverlay } from '../components/image-overlay.component';
import { HeartIcon, PlusIcon, ShareIcon } from '../components/icons';
import { Training } from './data/data';
import { ScrollView } from 'react-native-gesture-handler';
import { Tab,TabBar} from '@ui-kitten/components';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import {ProductListScreen} from './product-list.component';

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

export const Home = (): React.ReactElement => (
  <TopTabs.Navigator tabBar={(props) => <ProductsTabBar {...props}/>}>
    <TopTabs.Screen name='Tümü' component={ProductListScreen}/>
    <TopTabs.Screen name='davetlerim' component={ProductListScreen}/>
    <TopTabs.Screen name='katilimlarim' component={ProductListScreen}/>
  </TopTabs.Navigator>
);

/*
export const Home = ({navigation}): React.ReactElement => {

  const OnPressEventOrganizationCard = (): void => {
    navigation && navigation.navigate("EventOrganizationDetail");
  }

  const renderItemHeader = (info: ListRenderItemInfo<Training>): React.ReactElement => (
    <ImageOverlay
      style={styles.itemHeader}
      source={info.item.photo}>
      <Text
        style={styles.itemTitle}
        category='h4'
        status='control'>
        {info.item.title}
      </Text>
    </ImageOverlay>
  );

  const renderItemFooter = (): React.ReactElement => (
    <View style={styles.itemFooter}>
      <View style={styles.itemReactionsContainer}>
        <Button
          style={styles.iconButton}
          appearance='ghost'
          status='basic'
          accessoryRight={ShareIcon}/>
      </View>
      <Button
        style={styles.itemAddButton}
        appearance='ghost'
        accessoryRight={PlusIcon}>
        Davet Gönder
      </Button>
    </View>
  );


  const renderItem = (info: ListRenderItemInfo<Training>): React.ReactElement => (
    <Card onPress={OnPressEventOrganizationCard}
      style={styles.item}
      header={() => renderItemHeader(info)}
      footer={renderItemFooter}>
      <Text
        style={styles.itemDescription}
        category='s1'>
        {info.item.description}
      </Text>
    </Card>
  );


  return (
    <View style={styles.container}>
      <ScrollView>
        <View>
          <Text style={styles.titleHeader} category='h5'>Yakındaki Davetleriniz</Text>
        </View>
        <Divider></Divider>
        <List
          contentContainerStyle={styles.listContent}
          data={data}
          renderItem={renderItem}
        ></List>
      </ScrollView>
      <View style={styles.bottomButton}>
        <Text>Bottom View</Text>
      </View>
    </View>


  );
};

const styles = StyleSheet.create({

  bottomButton: {
    width: '100%',
    height: 50,
    backgroundColor: '#FF9800',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    bottom: 0
  },
  titleHeader: {
    textAlignVertical: 'center',
    textAlign: 'center',
    margin: 20
  },
  container: {
    backgroundColor: 'white',
    flex:1
  },
  listContent: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  item: {
    marginVertical: 8,
  },

  itemHeader: {
    minHeight: 220,
  },
  itemTitle: {
    position: 'absolute',
    left: 24,
    bottom: 24,
  },
  itemDescription: {
    marginHorizontal: -8,
  },
  itemFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  itemReactionsContainer: {
    flexDirection: 'row',
  },
  itemAddButton: {
    flexDirection: 'row-reverse',
    paddingHorizontal: 0,
  },
  iconButton: {
    paddingHorizontal: 0,
  },
});
*/
