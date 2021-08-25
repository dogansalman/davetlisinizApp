import React, { useContext, useEffect, useState  } from 'react';
import { ImageBackground, ListRenderItemInfo, View, Alert, Pressable, SafeAreaView } from 'react-native';
import { Button, List, StyleService, Text, useStyleSheet, Icon, IconElement, MenuItem, Layout, OverflowMenu } from '@ui-kitten/components';
import { ImageOverlay } from '../../components/image-overlay.component';
import { ProfileSocial } from '../../components/profile-social.component';
import { PersonAddIcon, MapPinIcon, PeopleIcon, EditIcon, TrashIcon, GiftIcon, CloseXIcon, ClockOutlineIcon, BankIcon, ShoppingBagIcon, SettingForkIcon } from '../../components/icons';
import { Post } from '../../model/post';
import { getEvent, getInvitedEventAttendances, attendanceToEvent, getAttendancedUsers, deleteEvent } from '../../services/events';
import { getUser } from '../../services/user-auth';
import { EventModel } from '../../model/event-model';
import { UserProfileContext } from '../../components/profile-context';
import { showToastr } from "../../services/toastr";
import { createPost, observePosts, approvePost, removePost } from '../../services/post';
import { LoaderContext } from "../../components/loader-context";
import EventAttendances from './components/event-attendaces';
import { PersonInList } from './components/event-person-list';
import Modal from 'react-native-modal';
import { useActionSheet } from '@expo/react-native-action-sheet'
import ShowActionSheetButton from '../../components/actionsheet-button'
import ImageManipulation from '../../components/image-manipulation';
import * as ImagePicker from 'expo-image-picker';
import { uploadImage } from '../../services/storage';
import { LoadingPost, TextLoading, ButtonsLoading, LoadAvatars } from '../../components/skeleton-loaders';
import { format } from "date-fns";
import { Camera } from 'expo-camera';

import ImageView from "react-native-image-viewing";
import ImageHeader from './components/image-header'
import ImageFooter from "./components/image-footer";


export const EventDetail = ({ navigation, route }) => {
  const { showActionSheetWithOptions } = useActionSheet();
  const styles = useStyleSheet(themedStyle);
  const { profile } = useContext(UserProfileContext);
  const [eventDetail, setEventDetail] = useState(new EventModel);
  const [isAttendance, setAttendance] = useState(true);
  const { setVisible } = useContext(LoaderContext);
  const [attendances, setAttendances] = useState([])
  const [eventOwner, setEventOwner] = useState(null);
  const [showPersonModal, setShowPersonModal] = useState(false);
  const [postLoad, setPostLoad] = useState(true)
  const [loadAttendance, setLoadAttendance] = useState(true)
  const [isVisibleEditor, setVisibleEditor] = useState(false);
  const [uri, setUri] = useState('');
  const [posts, setPosts] = useState([])
  const [showOption, setShowOption] = useState(false);
  const [showGiftOption, setShowGiftOption] = useState(false);

  const [showImages, setShowImages] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  


  
  /* On select overflow option menu */
  const onItemSelect = (itm) => {

    // Selected edit
    if (itm.row == 0) onNavigateToEdit();
    
    // Selected delete
    if (itm.row == 1) {
      Alert.alert("Onay", "Davetiniz kalıcı olarak kaldırılacak. Emin misiniz ?", [
        { text: "Hayır", onPress: () => null, style: "cancel" },
        {
          text: "Tamam",
          onPress: () => {
            // On selected delete event
            setVisible(true)
            deleteEvent(eventDetail.uid).then(() => {
              navigation && navigation.navigate('Home', { screen: 'Home' });
              showToastr('Davetiniz silindi', 'success');
              setVisible(false)
            }).catch(e => {
              showToastr('Lütfen tekrar deneyin.', 'error')
              setVisible(false)
            })
          }
        }
      ]);
    }
    setShowOption(false)
  };

  /* ON select overfow gift menu */
  const onSelectGiftOption = (itm) => {

    // Havale/EFT 
    if (itm.row == 1) setShowPersonModal(true);
    
    // Online Credit Card
    if (itm.row == 1) {   }

    setShowGiftOption(false)
  };

 /* Overflow menu buttons */
  const renderToggleButton = () => (
    <Pressable onPress={() => setShowOption(true)} style={({ pressed }) => [{ opacity: pressed ? .8 : 1 }, { backgroundColor: 'transparent', flexDirection: 'row', padding: 5, borderRadius: 4, marginRight: 15 }]}>
      <SettingForkIcon width={22} height={22} fill={'#fff'}></SettingForkIcon>
    </Pressable>
  );

   /* Gift menu button */
   const renderToggleGiftButton = () => (
    <Button style={styles.profileButton} accessoryLeft={GiftIcon} onPress={() => setShowGiftOption(true)}>
      HEDİYE GÖNDER
    </Button>
  );



  /* Upload image to cloud  */
  const imageToCloud = (photo, desc = "") => {
    setVisible(true)

    let p = new Post()
    p.description = desc;
    p.approved = eventDetail.owner_user == profile.uid;
    createPost(p, eventDetail.uid).then(postId => {
      setVisible(false);
      uploadImage(photo, `${eventDetail.uid}/posts/${postId}`).then(() => {
        showToastr("Gönderiniz iletildi.", 'success');
      }).catch(() => {
        // Todo: Eğer image buluta gönderilmez ise postu sil.
        showToastr("Bir sorun oluştu. Tekrar deneyin.", 'error');
        setVisible(false);
      })
    }).catch(() => {
      showToastr("Bir sorun oluştu. Tekrar deneyin.", 'error');
      setVisible(false);
    })
  }

  const openCamera =  async () => {
    const { status } = await Camera.requestPermissionsAsync();
    if(status != 'granted') {
      showToastr('Kamera erişim izni bulunmuyor.', 'error');
      return;
    }
    return await ImagePicker.launchCameraAsync()
  }
  /* On choose image  */
  const onChooseImagePress = async (selectedIndex) => {

    if (selectedIndex == 2) {
      setVisibleEditor(false)
      return;
    };

    // From libary
    let result = selectedIndex ? await ImagePicker.launchImageLibraryAsync() : await openCamera();
    if (!result.cancelled) {
      setUri(result.uri)
      setVisibleEditor(true)
    }
  }


  const AddPostMedia = (): React.ReactElement => {
    return (
      <View style={{ backgroundColor: 'transparent', position: 'absolute', bottom: 10, alignSelf: 'center' }}>
        <ShowActionSheetButton
          withIcons
          btnIcon='circle-with-plus'
          optionList={['Kamera', 'Galeri', 'İptal']}
          cancelButtonIndex={2}
          iconList={['camera-enhance', 'folder-open', 'close']}
          onSelection={(index) => onChooseImagePress(index)}
          showActionSheetWithOptions={showActionSheetWithOptions}
        />
      </View>
    );
  }


  const togglePersonModal = () => {
    setShowPersonModal(!showPersonModal)
  }


  const onNavigateContacts = (): void => {
    navigation && navigation.navigate('Contacts', { screen: 'Contacts', params: { event_id: eventDetail.uid, geoplace: eventDetail.geoplace } });
  };

  const onNavigateToEdit = (): void => {

    navigation && navigation.navigate('CreateEvent', { screen: 'CreateEvent', params: { event: eventDetail.uid } });
  };

  const onShowLocation = (): void => {
    navigation && navigation.navigate('Map', { screen: 'Map', params: { latlng: eventDetail.latlng, geoplace: eventDetail.geoplace } });
  };

  const LeftBackButton = (): IconElement => (
    <Icon style={{ width: 25, height: 25 }} fill={'#fff'} name='arrow-back-outline' />
  )

  const attendaceEvent = () => {
    Alert.alert("Onay", "Davete katılmak üzeresiniz ?", [
      {
        text: "Hayır",
        onPress: () => null,
        style: "cancel"
      },
      {
        text: "Tamam",
        onPress: () => {
          setVisible(true);
          attendanceToEvent(eventDetail.uid, profile).then(() => {
            setVisible(false);
            showToastr("Davete katıldınız", 'success');
            setAttendance(true);
          }).catch((err) => showToastr("Üzgünüm bir sorun oluştu.", 'error'))
        }
      }
    ]);
  }

  const EmptyMessage = (): React.ReactElement => {
    if (eventDetail.owner_user != profile.uid || !isAttendance) return null;

    return (
      <View style={styles.emptyView}>
        <Text appearance='hint' category='p2' style={{ paddingTop: 50 }}>Medya bulunamadı. İlk gönderiyi siz yayınlayın! </Text>
      </View>
    )
  }

  const renderPhoto = (item) => {
    if (item.photo) {
      return { uri: item.photo_thumb }
    }
    return require('../../assets/images/image-uploading.gif');
  }

  const postApprove = (post_id) => {
    Alert.alert("Onay", "Gönderi yayınlacak onaylıyor musunuz ?", [
      {
        text: "İptal",
        onPress: () => null,
        style: "cancel"
      },
      {
        text: "Yayınla",
        onPress: () => {
          setVisible(true);
          approvePost(eventDetail.uid, post_id).then(() => {
            setVisible(false);
            showToastr("Gönderi onaylandı.", 'success');
          }).catch((err) => showToastr("Üzgünüm bir sorun oluştu.", 'error'))
        },
        style: "cancel"
      },
      {
        text: "Kaldır",
        onPress: () => {
          setVisible(true);
          removePost(eventDetail.uid, post_id).then(() => {
            setVisible(false);
            showToastr("Gönderi kaldırıldı.", 'success');
          }).catch((err) => showToastr("Üzgünüm bir sorun oluştu.", 'error'))
        }
      }
    ]);
  }

  /* Show image view 
     index: Selected post index
  */
  const openImageView = (index) => {
    setShowImages(true);
    setSelectedImageIndex(index)
  }

  const renderPostItem = (info: ListRenderItemInfo<Post>): React.ReactElement => {

    const selectedIndex = posts.findIndex(f => f.photo == info.item.photo);

    const url = renderPhoto(info.item)
    return (
      <Pressable style={({ pressed }) => [{ opacity: pressed ? .8 : 1 }, { flex: 1 }]} onPress={() => openImageView(selectedIndex)}>
        <View>
          {!info.item.approved && profile.uid == eventDetail.owner_user &&
            <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 1, justifyContent: 'center', alignItems: 'center' }}>
              <Pressable style={({ pressed }) => [{ opacity: pressed ? .8 : 1 }]} onPress={() => postApprove(info.item.uid)}>
                <View style={{ backgroundColor: '#000000a1', borderRadius: 5, padding: 5, flexDirection: 'row' }}>
                  <ClockOutlineIcon fill={'#fff'} height={20} width={20} ></ClockOutlineIcon>
                  <Text style={{ color: '#fff', marginLeft: 3 }} appearance='hint' category='s2'>Onay Bekliyor</Text>
                </View>
              </Pressable>
            </View>
          }
          <ImageBackground
            style={styles.postItem}
            source={url}>
          </ImageBackground>
        </View>
      </Pressable>
    )
  }

  const EventStaticsHead = (): React.ReactElement => {
    return (
      <View style={{ alignItems: 'flex-end', flexDirection: 'row', flex:1 }}>
          <ProfileSocial
            style={styles.profileSocial}
            hint='Medya'
            value={posts.length.toString()}
          />
          <ProfileSocial
            style={styles.profileSocial}
            hint='Katılımcı'
            value={`${attendances.length}`}
          />
          <ProfileSocial
            style={styles.profileSocial}
            hint='Davet Tipi'
            value={eventDetail.event_type}
          />
      </View>
    )
  }

  const onRequestClose = () => setShowImages(false);

  const getImageSources = () => {
    if(!posts) return [];
    const srcs = posts.map(s => s.photo)
    const imgs = [];
    srcs.forEach(i => {
      imgs.push({
        uri: i
      });
    })
    return imgs;
  }
  // listening posts in event
  useEffect(() => {
    if (!eventDetail || !eventDetail.uid) return;
  
    if(eventDetail.owner_user == profile.uid || isAttendance) {
      observePosts(eventDetail).onSnapshot(f => {
        const _posts = [];
        f.docs.forEach(i => { _posts.push(i.data()) })
        setPosts(_posts);
        setPostLoad(false);
      })
    } else {
      setPostLoad(false);
    }

    // listening attendanced user in to event
    getAttendancedUsers(route.params.uid).onSnapshot(f => {
    const _attendances = [];
    
    // get user photo and fullname;
    (async () => {
      if(f.docs.length == 0) setLoadAttendance(false);


      f.docs.forEach(i => {
        (async () => {
          const realtime_user_data = await getUser(i.id);
          let attendancedUser = i.data();
          if (!_attendances.find(f => f.uid == i.id)) {
            attendancedUser["photo"] = realtime_user_data.photo;
            attendancedUser["uid"] = i.id;
            attendancedUser["name"] = realtime_user_data.getFullName();
            _attendances.push(attendancedUser)
          }
          setAttendances(_attendances)
          setLoadAttendance(false);
        })()
      })
    })()
    })

    return () => {};

  }, [eventDetail])
  

  useEffect(() => {

    if (!route.params || !route.params.uid) {
      showToastr('Davete ulaşılamadı.', 'error')
      navigation.goBack()
    }


    setAttendances([]);
    setPosts([]);
    setPostLoad(true);
    setLoadAttendance(true);

    (async () => {
      const detail = await getEvent(route.params.uid);
      if (detail.owner_user != profile.uid) {
        const invitationAttendance = await getInvitedEventAttendances(route.params.uid);
        const ownerProfile = await getUser(detail.owner_user);
        setEventOwner(ownerProfile);
        setAttendance(invitationAttendance.attendance);
      } else {
        setEventOwner(profile);
      }
      setEventDetail(detail);
      
      setVisible(false);

    })();

    return () => {  }
  }, [route.params])



  return (
    <SafeAreaView style={{ flex: 1 }}>
        <List  ListHeaderComponent={
          <>
            <ImageOverlay
              style={[styles.header, { height: 400 }]}
              source={eventDetail?.cover && ( eventDetail.uid == route.params.uid) ? { uri: eventDetail.cover_thumbnail } : require('../../assets/images/image-background.png')}>
              <Button delayPressIn={0} style={{ position: 'absolute', top: 20, zIndex: 10, left: 20 }} appearance="ghost" accessoryLeft={LeftBackButton} onPress={() => navigation.goBack()} status="basic"></Button>
              <Button delayPressIn={0} onPress={togglePersonModal} style={{ position: 'absolute', top: 20, zIndex: 10, right: 20 }} status='control' appearance='ghost' accessoryRight={PeopleIcon}></Button>

              {eventDetail.owner_user == profile.uid && <Layout style={{ backgroundColor: 'transparent', position: 'absolute', top: 27, zIndex: 10, right: 70 }} level='1'>
                <OverflowMenu
                  anchor={renderToggleButton}
                  visible={showOption}
                  onSelect={onItemSelect}
                  onBackdropPress={() => setShowOption(false)}>
                  <MenuItem accessoryLeft={EditIcon} style={{ width: 230 }} title='Değiştir' />
                  <MenuItem accessoryLeft={TrashIcon} style={{ width: 230 }} title='Daveti İptal Et' />
                </OverflowMenu>
              </Layout>}
              <EventStaticsHead></EventStaticsHead>
            </ImageOverlay>

            
            <View style={{ backgroundColor: '#0000001a' }}>

           
            {(eventDetail.uid != route.params.uid) && <ButtonsLoading></ButtonsLoading>}
            { ( eventDetail.uid == route.params.uid) &&  <View style={styles.profileButtonsContainer}>
                {eventDetail.owner_user == profile.uid && <Button
                  style={styles.profileButton}
                  accessoryLeft={PersonAddIcon}
                  onPress={onNavigateContacts}>
                  DAVET GÖNDER
                </Button>}

                {eventDetail.owner_user != profile.uid && !isAttendance && <Button
                  style={styles.profileButton}
                  accessoryLeft={PersonAddIcon}
                  onPress={attendaceEvent}
                >
                  DAVETE KATIL
                </Button>}

                {eventDetail.owner_user != profile.uid && isAttendance && <Layout style={{ backgroundColor: 'transparent'}} level='1'>
                <OverflowMenu
                  style={{width:300}}
                  anchor={renderToggleGiftButton}
                  visible={showGiftOption}
                  onSelect={onSelectGiftOption}
                  onBackdropPress={() => setShowGiftOption(false)}>
                  <MenuItem disabled accessoryLeft={BankIcon} style={{ width: 430 }} title='KREDİ KARTI İLE (YAKINDA)' />
                  <MenuItem accessoryLeft={ShoppingBagIcon} style={{ width: 430 }} title='HAVALE/EFT' />
                </OverflowMenu>
              </Layout>}

                <Button
                  style={styles.profileButton}
                  status='control'
                  accessoryLeft={MapPinIcon}
                  onPress={onShowLocation}>
                  KONUM
                </Button>
              </View>}
              
              {(eventDetail.uid != route.params.uid) && <TextLoading></TextLoading> }

              {( eventDetail.uid == route.params.uid) && <View style={styles.timeDetail}>
                <ProfileSocial
                  style={styles.date_label}
                  hint='TARİH'
                  value={format(eventDetail.date, "dd.LL.yyyy")}
                />

                <ProfileSocial
                  style={styles.date_label}
                  hint='BAŞLANGIÇ'
                  value={format(eventDetail.start_time, "HH:mm")}
                />

                <ProfileSocial
                  style={styles.date_label}
                  hint='BİTİŞ'
                  value={format(eventDetail.end_time, "HH:mm")}
                />

              </View>
            }
            </View>
        

            {(eventDetail.uid != route.params.uid) && <TextLoading></TextLoading> }
            {( eventDetail.uid == route.params.uid)  && <Text style={styles.sectionLabel} category='h6'> {eventDetail.title} </Text>}
            {( eventDetail.uid == route.params.uid) && <Text style={styles.profileDescription}> {eventDetail.description}</Text>}
            
            
            {(loadAttendance || eventDetail.uid != route.params.uid) && <LoadAvatars></LoadAvatars>}
            
            {((eventDetail.owner_user == profile.uid || isAttendance ) && !loadAttendance) && <Text style={styles.sectionLabel} category='h6'> KATILIMCILAR </Text>}
            {((eventDetail.owner_user == profile.uid || isAttendance) && !loadAttendance) && <EventAttendances attendances={attendances}></EventAttendances>}

            {(postLoad || eventDetail.uid != route.params.uid) && <LoadingPost></LoadingPost>}
          
          </>
        } ListEmptyComponent={EmptyMessage} data={posts} numColumns={3} renderItem={renderPostItem} />

        <Modal isVisible={showPersonModal}
          backdropColor={'#ee5253'}
          backdropOpacity={1}
          coverScreen={true}
          onSwipeComplete={togglePersonModal}
          swipeDirection={['down']}
          style={{ justifyContent: 'flex-end', margin: 0 }}>
          <SafeAreaView style={{ flex: 1, backgroundColor: "transparent" }}>
            <View style={styles.modalView}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignContent: 'center' }}>
                <Text style={styles.headerText}> DAVET SAHİPLERİ</Text>
                <Button appearance="ghost" accessoryRight={CloseXIcon} onPress={togglePersonModal} status="basic"></Button>
              </View>
            </View>
            <View style={{ flex: 1, paddingLeft: 20, backgroundColor: '#fff' }}>
              <PersonInList disableEdit={true} eventPersons={eventDetail.eventPersons}></PersonInList>
            </View>
          </SafeAreaView>
         
        </Modal>
     
      {(eventDetail.owner_user == profile.uid || isAttendance) && <AddPostMedia></AddPostMedia>}


      {isVisibleEditor && <ImageManipulation showDescription={true} uri={uri} setUri={setUri} isVisible={isVisibleEditor}
        onSelection={(url, desc) => {
          //send to cloud 
          imageToCloud(url, desc)
        }}
        onToggle={() => setVisibleEditor(!isVisibleEditor)}></ImageManipulation>}

      <ImageView
        images={getImageSources()}
        imageIndex={selectedImageIndex}
        visible={showImages}
        swipeToCloseEnabled={false}
     
        FooterComponent={({ imageIndex }) => (
          <ImageFooter imagesTitle={posts[imageIndex].description} imageIndex={imageIndex} imagesCount={posts.length} />
        )}
        onRequestClose={() => setShowImages(false)}
        HeaderComponent={
          ({ imageIndex }) => {
            return (
              <ImageHeader event_id={eventDetail.uid} allow_delete={profile.uid == eventDetail.owner_user} post={posts[imageIndex]} onRequestClose={onRequestClose} />
            );
          }
        }
      />
    </SafeAreaView>
  );
};

const themedStyle = StyleService.create({
  container: {
    flex: 1,
    backgroundColor: '#fafafa',
  },
  headerText: {
    fontSize: 16,
    color: "#666",
    alignSelf: 'center',
  },
  modalView: {
    margin: 10,
    backgroundColor: "white",
    borderRadius: 10,
    padding: 15,
    alignItems: "stretch",
    shadowColor: "#000",

  },
  header: {
    paddingVertical: 24,
    alignItems: 'center',
  },
  profileButtonsContainer: {
    flexDirection: 'row',
    marginVertical: 10,
    marginHorizontal: 10,
  },
  profileButton: {
    flex: 1,
    marginHorizontal: 4,
  },

  profileSocial: {
    flex: 1,
    height: 50,
    color: '#fff',
  },
  date_label: {
    flex: 1,
    color: '#505050',
  },
  timeDetail: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    height: 70,
    paddingTop: 5,
    marginTop: 0,
    alignContent: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',

  },
  sectionLabel: {
    marginTop: 24,
    marginBottom: 8,
    marginHorizontal: 16,
  },
  profileDescription: {
    marginHorizontal: 16,
  },
  postItem: {
    flex: 1,
    aspectRatio: 1.0,
  },
  addPostMedia: {
    width: 50,
    height: 50,
    borderRadius: 40,
    justifyContent: 'center'
  },
  emptyView: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  }
});
