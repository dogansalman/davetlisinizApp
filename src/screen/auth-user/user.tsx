import React from 'react';
import { ImageBackground, ListRenderItemInfo, ScrollView, StyleSheet, View, TouchableOpacity } from 'react-native';
import {
  Avatar,
  Button,
  Divider,
  Layout,
  Text,
} from '@ui-kitten/components';
import { ProfileSocial } from '../../components/profile-social.component';
import { CategoryList } from '../../components/category-list.component';
import { PersonIcon, PlusOutLineIcon, PinIcon } from '../../components/icons';
import { Post, Profile } from '../../model/data-profile';
import LoaderContext from '../../components/loader-context';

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

const styles = StyleSheet.create(
  {
    contentContainer: {
      flex: 1,
      backgroundColor: '#fff',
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
    tinyButtonContainer: {
      alignItems: 'center',
      marginTop: 10,
      padding: 5
    },
    tinyButton: {
      color: '#d5d5d5',
      fontSize: 14,
      marginVertical: 0
    }
  }
);

export default class extends React.Component {

  static contextType = LoaderContext;
 
  constructor(props) {
    super(props);
    props.navigation.addListener('navigation', this.componentDidLoad())
    //props.navigation.addListener('focus', this.componentDidLoad())
  }

  componentDidLoad() {
      //this.context.setVisible({visible: true})
     // this.context && this.context.setVisible({visible: false})
  }
    // Hide spinner loader

    componentDidMount() {
      this.context.setVisible({visible: false})
     
    }

    componentWillMount() {
      this.context.setVisible({visible: true})
    }
    


  abortController = new AbortController();
  componentWillUnmount() {
    this.abortController.abort();
  }

  renderPostItem = (info: ListRenderItemInfo<Post>): React.ReactElement => (
    <TouchableOpacity style={styles.tinyButtonContainer} activeOpacity={.8} onPress={() => this.OpenImageView(this.props, info)}>
      <ImageBackground
        style={styles.postItem}
        source={info.item.photo}
      />
    </TouchableOpacity>


  );

  onCreateEventButtonPress = (): void => {
    this.props.navigation && this.props.navigation.navigate('CreateEvent');
  };


  onUserDetailButtonPress = (): void => {
    this.props.navigation && this.props.navigation.navigate('UserDetail');
  };

  OpenImageView = (props, imgSrc) => {
    this.props.navigation && this.props.navigation.navigate('ImageView', {});
  }


  render() {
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
                <PinIcon />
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
              onPress={this.onCreateEventButtonPress}
            >
              DAVET OLUŞTUR
              </Button>
            <Button
              appearance='outline'
              style={styles.profileButton}
              accessoryLeft={PersonIcon}
              onPress={this.onUserDetailButtonPress}>
              HESABIM
              </Button>
          </View>
          <Divider style={styles.profileSocialsDivider} />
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
          renderItem={this.renderPostItem}
        />
        <CategoryList
          contentContainerStyle={styles.postsList}
          hint='@Ayşe & Ali Düğünü'
          data={[...travelPosts, ...travelPosts]}
          renderItem={this.renderPostItem}
        />
        <CategoryList
          contentContainerStyle={styles.postsList}
          hint='@Fatma & Mustafa Düğünü'
          data={[...stylePosts, ...stylePosts]}
          renderItem={this.renderPostItem}
        />

      </ScrollView>
    )
  }
};
