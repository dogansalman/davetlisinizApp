import React, {useContext, useEffect, useState} from 'react';
import { ImageBackground, ListRenderItemInfo, ScrollView, View} from 'react-native';
import { Avatar, Button, List, StyleService, Text, useStyleSheet } from '@ui-kitten/components';
import { ImageOverlay } from '../../components/image-overlay.component';
import { ProfileSocial } from '../../components/profile-social.component';
import { PersonAddIcon,  MapPinIcon } from '../../components/icons';
import { Post, Profile } from '../../model/data-event';
import { getEvent } from '../../services/events';
import { EventModel } from '../../model/event-model';
import {UserProfileContext} from '../../components/profile-context';
import { showToastr } from "../../services/toastr";
import {LoaderContext} from "../../components/loader-context";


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

export const EventDetail = ({navigation, route}): React.ReactElement => {


  const styles = useStyleSheet(themedStyle);
  const {profile} = useContext(UserProfileContext);
  const [eventDetail, setEventDetail] = useState(new EventModel);
  const {setVisible} = useContext(LoaderContext);


  const onFollowButtonPress = (): void => {
    navigation && navigation.goBack();
  };

  const onShowLocation = (): void => {
    navigation && navigation.navigate('Map', {screen: 'Map',  params: {latlng: eventDetail.latlng}});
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

  useEffect(() => {
    if(!route.params || !route.params.uid) {
      showToastr('Davete ulaşılamadı.', 'error')
      navigation.goBack()
    }

    const unsubscribe = navigation.addListener('focus', () => {
      getEvent(route.params.uid).then(r => {
        setEventDetail(r.data());
        setVisible(false)
      })
    });

    // Return the function to unsubscribe from the event so it gets removed on unmount
    return unsubscribe;
  })

  return (
    <ScrollView style={styles.container}>
      <ImageOverlay
        style={styles.header}
        source={eventDetail.cover ? {uri: eventDetail.cover}: require('../../assets/images/image-background.png') }>
        <Avatar
          style={styles.profileAvatar}
          source={profile.photo ? {uri: profile.photo}: require('../../assets/images/profile-photo.jpg')}
        />
        <Text
          style={styles.profileName}
          category='h5'
          status='control'>
          {profile.getFullName()}
        </Text>
        <View style={styles.locationContainer}>
          <MapPinIcon style={{fill: '#fff', width:'18px', height: '18px'}} />
          <Text
            style={styles.location}
            status='control'>
            {eventDetail.event_type}
          </Text>
        </View>
        <View style={styles.locationContainer}>
          <MapPinIcon style={{fill: '#fff', width:'18px', height: '18px'}} />
          <Text
            style={styles.location}
            status='control'>
            {eventDetail.description}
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
            onPress={onShowLocation}>
            KONUM
          </Button>
        </View>
        <View style={styles.socialsContainer}>
          <ProfileSocial
            style={styles.profileSocial}
            hint='Davetli'
            value={`${0}`}
          />
          <ProfileSocial
            style={styles.profileSocial}
            hint='Katılımcı'
            value={`${0}`}
          />
          <ProfileSocial
            style={styles.profileSocial}
            hint='SSS'
            value={`${0}`}
          />
        </View>
      </ImageOverlay>

      <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}>
        <Text
          style={styles.sectionLabel}
          category='s1'>
          {eventDetail.title}
        </Text>
      </View>
      <Text
        style={styles.profileDescription}
        appearance='hint'>
        {eventDetail.description}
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
  },
  profileSocial: {
    flex: 1,
    color: 'white',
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



