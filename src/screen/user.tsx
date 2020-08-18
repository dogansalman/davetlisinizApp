import React from 'react';
import { ImageBackground, ListRenderItemInfo, ScrollView, View } from 'react-native';
import {
  Avatar,
  Button,
  Divider,
  Layout,
  StyleService,
  Text,
  useStyleSheet,
} from '@ui-kitten/components';
import { ProfileSocial } from '../components/profile-social.component';
import { CategoryList } from '../components/category-list.component';
import { PersonIcon, PlusOutLineIcon, PinIcon, CheckMarkIcon } from '../components/icons';
import { Post, Profile } from '../model/data-profile';

const profile: Profile = Profile.helenKuper();

const plantPosts: Post[] = [
  Post.plant1(),
  Post.plant2(),
  Post.plant3(),
];


const travelPosts: Post[] = [
  Post.travel1(),
  Post.travel2(),
  Post.travel3(),
];

const stylePosts: Post[] = [
  Post.style1(),
  Post.style2(),
  Post.style3(),
];

export const User = ({ navigation }): React.ReactElement => {

  const styles = useStyleSheet(themedStyle);

  const onFollowButtonPress = (): void => {
    navigation && navigation.goBack();
  };

  const onUserDetailButtonPress = (): void => {
    navigation && navigation.navigate('UserDetail');
  };

  const renderPostItem = (info: ListRenderItemInfo<Post>): React.ReactElement => (
    <ImageBackground
      style={styles.postItem}
      source={info.item.photo}
    />
  );

  return (
    <ScrollView style={styles.contentContainer}>
      <Layout
        style={styles.header}
        level='1'>
        <View style={styles.profileContainer}>
          <View style={styles.profileDetailsContainer}>
            <Text category='h4'>
              {profile.fullName}
            </Text>
            <View style={styles.profileLocationContainer}>
              <PinIcon/>
              <Text
                style={styles.profileLocation}
                appearance='hint'
                category='s1'>
                {profile.location}
              </Text>
            </View>
          </View>
          <Avatar
            style={styles.profileAvatar}
            size='large'
            source={profile.photo}
          />
        </View>
        <View style={styles.profileButtonsContainer}>
          <Button
            style={styles.profileButton}
            accessoryLeft={PlusOutLineIcon}
            onPress={onFollowButtonPress}>
            DAVET OLUŞTUR
          </Button>
          <Button
            appearance='outline'
            style={styles.profileButton}
            accessoryLeft={PersonIcon}
            onPress={onUserDetailButtonPress}>
            HESABIM
          </Button>
        </View>
        <Divider style={styles.profileSocialsDivider}/>
        <View style={styles.profileSocialsContainer}>
          <ProfileSocial
            hint='Fotoğraf'
            value={`${profile.followers}`}
          />
          <ProfileSocial
            hint='Davet'
            value={`${profile.following}`}
          />
          <ProfileSocial
            hint='Davetiye'
            value={`${profile.posts}`}
          />
        </View>
      </Layout>
      <CategoryList
        contentContainerStyle={styles.postsList}
        hint='@Kerem & Aslı Düğünü'
        data={[...plantPosts, ...plantPosts]}
        renderItem={renderPostItem}
      />
      <CategoryList
        contentContainerStyle={styles.postsList}
        hint='@Ayşe & Ali Düğünü'
        data={[...travelPosts, ...travelPosts]}
        renderItem={renderPostItem}
      />
      <CategoryList
        contentContainerStyle={styles.postsList}
        hint='@Fatma & Mustafa Düğünü'
        data={[...stylePosts, ...stylePosts]}
        renderItem={renderPostItem}
      />
    </ScrollView>
  );
};



const themedStyle = StyleService.create({
  contentContainer: {
    flex: 1,
    backgroundColor: 'background-basic-color-2',
  },
  header: {
    padding: 16,
  },
  profileContainer: {
    flexDirection: 'row',
  },
  profileDetailsContainer: {
    flex: 1,
    marginHorizontal: 8,
  },
  profileLocationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileLocation: {
    marginHorizontal: 8,
  },
  profileAvatar: {
    marginHorizontal: 8,
  },
  profileButtonsContainer: {
    flexDirection: 'row',
    marginVertical: 24,
  },
  profileButton: {
    flex: 1,
    marginHorizontal: 4,
  },
  profileSocialsDivider: {
    marginHorizontal: -16,
  },
  profileSocialsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginTop: 24,
    marginBottom: 8,
  },
  postsList: {
    paddingHorizontal: 8,
  },
  postItem: {
    width: 144,
    height: 144,
    borderRadius: 4,
    marginHorizontal: 8,
    overflow: 'hidden',
  },
});
