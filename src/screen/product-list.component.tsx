import React from 'react';
import { Dimensions, ImageBackground, ListRenderItemInfo, View, StyleSheet } from 'react-native';
import { Button, Card, List, StyleService, Text,Divider, Layout, useStyleSheet } from '@ui-kitten/components';

import { Training } from '../model/data';
import { ImageOverlay } from '../components/image-overlay.component';
import { HeartIcon, PlusIcon, ShareIcon } from '../components/icons';
import { ScrollView } from 'react-native-gesture-handler';
const data: Training[] = [
  Training.basketball(),
  Training.running(),
  Training.workout(),
];

export const ProductListScreen = ({ navigation, route }): React.ReactElement => {





  const displayEvents: Training[] = data.filter(product => product.category === route.name);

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
        {info.item.category}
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
        <Divider></Divider>
        <List
          contentContainerStyle={styles.listContent}
          data={displayEvents.length && displayEvents ? displayEvents: data}
          renderItem={renderItem}
        ></List>
      </ScrollView>
      <Divider/>
      <Button
        style={styles.addButton}
        size='giant'>
        YENİ DAVET OLUŞTUR
      </Button>
    </View>



  );
};

const styles = StyleSheet.create({

  addButton: {
    marginHorizontal: 16,
    marginVertical: 24,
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




