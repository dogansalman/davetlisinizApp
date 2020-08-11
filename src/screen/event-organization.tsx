import React from 'react';
import {Image, ImageBackground, ListRenderItemInfo, ScrollView, View, YellowBox} from 'react-native';
import { Avatar, Button, List, StyleService, Text, useStyleSheet, Icon } from '@ui-kitten/components';
import { ImageOverlay } from '../components/image-overlay.component';
import { ProfileSocial } from '../components/profile-social.component';
import { MessageCircleIcon, PersonAddIcon, PinIcon, MapPinIcon } from '../components//icons';
import { Post, Profile } from '../screen/data/data-event';
import {components} from '@eva-design/eva/mapping';


/*
 * Will warn because container view is ScrollView that contains 3 List components inside.
 * Better workaround depends on the user needs.
 */
YellowBox.ignoreWarnings(['VirtualizedLists should never be nested inside plain ScrollViews']);

const profile: Profile = Profile.helenKuper();

const friends: Profile[] = [
  Profile.jenAustin(),
  Profile.jenniferGreen(),
  Profile.helenKuper(),
  Profile.jenAustin(),
  Profile.jenniferGreen(),
  Profile.helenKuper(),
];

const posts: Post[] = [
  Post.plant1(),
  Post.travel1(),
  Post.style1(),
  Post.style1(),
  Post.plant1(),
  Post.travel1(),
  Post.travel1(),
  Post.style1(),
  Post.plant1(),
];

export const EventOrganizationDetail = ({ navigation }): React.ReactElement => {

  const styles = useStyleSheet(themedStyle);

  const onFollowButtonPress = (): void => {
    navigation && navigation.goBack();
  };

  const onMessageButtonPress = (): void => {
    //navigation && navigation.navigate('Chat1');
  };

  const renderFriendItem = (info: ListRenderItemInfo<Profile>): React.ReactElement => (
    <View style={styles.friendItem}>
      <Avatar source={info.item.photo}/>
      <Text
        style={styles.friendName}
        category='c2'>
        {info.item.firstName}
      </Text>
    </View>
  );

  const renderPostItem = (info: ListRenderItemInfo<Post>): React.ReactElement => (
    <ImageBackground
      style={styles.postItem}
      source={info.item.photo}
    />
  );

  return (
    <ScrollView style={styles.container}>
      <ImageOverlay
        style={styles.header}
        source={require('../assets/images/wedding_photo.jpg')}>
        <Avatar
          style={styles.profileAvatar}
          source={profile.photo}
        />
        <Text
          style={styles.profileName}
          category='h5'
          status='control'>
          {profile.fullName}
        </Text>
        <View style={styles.locationContainer}>
          <MapPinIcon style={{fill: '#fff', width:'18px', height: '18px'}} />
          <Text
            style={styles.location}
            status='control'>
            {profile.location}
          </Text>
        </View>
        <View style={styles.profileButtonsContainer}>
          <Button
            style={styles.profileButton}
            accessoryLeft={PersonAddIcon}
            onPress={onFollowButtonPress}>
            DAVET GÖNDER
          </Button>
          <Button
            style={styles.profileButton}
            status='control'
            accessoryLeft={MapPinIcon}
            onPress={onMessageButtonPress}>
            KONUM
          </Button>
        </View>
        <View style={styles.socialsContainer}>
          <ProfileSocial
            style={styles.profileSocial}
            hint='Davetli'
            value={`${profile.followers}`}
          />
          <ProfileSocial
            style={styles.profileSocial}
            hint='Katılımcı'
            value={`${profile.following}`}
          />
          <ProfileSocial
            style={styles.profileSocial}
            hint='SSS'
            value={`${profile.posts}`}
          />
        </View>
      </ImageOverlay>

      <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}>
        <Text
          style={styles.sectionLabel}
          category='s1'>
          Doğan & Selin Düğünü
        </Text>
      </View>

      <View style={{flexDirection: 'row'}}>




      </View>
      <Text
        style={styles.profileDescription}
        appearance='hint'>
        {profile.description}
      </Text>
      <Text
        style={styles.sectionLabel}
        category='s1'>
        Katılanlar
      </Text>
      <List
        contentContainerStyle={styles.friendsList}
        horizontal={true}
        data={friends}
        renderItem={renderFriendItem}
      />
      <Text
        style={styles.sectionLabel}
        category='s1'>
        Fotoğraflar
      </Text>
      <List
        data={posts}
        numColumns={3}
        renderItem={renderPostItem}
      />
    </ScrollView>
  );
};

const themedStyle = StyleService.create({
  container: {
    flex: 1,
    backgroundColor: 'background-basic-color-2',
  },
  header: {
    paddingVertical: 24,
    alignItems: 'center',
  },
  profileAvatar: {
    width: 124,
    height: 124,
    borderRadius: 62,
    marginVertical: 16,
  },
  profileName: {
    zIndex: 1,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    color: 'white'
  },
  location: {
    marginVertical: 8,
    color: 'white'
  },
  profileButtonsContainer: {
    flexDirection: 'row',
    marginVertical: 32,
    marginHorizontal: 20,
  },
  profileButton: {
    flex: 1,
    marginHorizontal: 4,
  },
  socialsContainer: {
    flexDirection: 'row',
    width: '75%',
    marginVertical: 8,
    color: 'White',
    tintColor: 'white'
  },
  profileSocial: {
    flex: 1,
    color: 'white',
    tintColor: 'white'
  },
  sectionLabel: {
    marginTop: 24,
    marginBottom: 8,
    marginHorizontal: 16,
  },
  profileDescription: {
    marginHorizontal: 16,
  },
  friendsList: {
    marginHorizontal: 8,
  },
  friendItem: {
    alignItems: 'center',
    marginHorizontal: 8,
  },
  friendName: {
    marginTop: 8,
  },
  postItem: {
    flex: 1,
    aspectRatio: 1.0,
  },
  mapIcon: {
    color: 'white'
  }
});



