import React from 'react';
import { ListRenderItemInfo, StyleSheet, View } from 'react-native';
import { Button, Card, List, Text, Layout, Divider } from '@ui-kitten/components';
import { ImageOverlay } from '../components/image-overlay.component';
import { HeartIcon, PlusIcon, ShareIcon } from '../components/icons';
import { Training } from './data/data';
import { ScrollView } from 'react-native-gesture-handler';

const data: Training[] = [
  Training.basketball(),
  Training.running(),
  Training.workout(),
];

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
    <Layout>
      <View>
        <Text style={styles.titleHeader} category='h5'>Yakındaki Davetleriniz</Text>
      </View>

      <Divider></Divider>
      <List
          style={styles.container}
          contentContainerStyle={styles.listContent}
          data={data}
          renderItem={renderItem}
        ></List>

    </Layout>

  );
};

const styles = StyleSheet.create({

  titleHeader: {
    textAlignVertical: 'center',
    textAlign: 'center',
    margin: 20
  },
  container: {
    backgroundColor: 'white',

  },
  list: {
    flex: 1,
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
