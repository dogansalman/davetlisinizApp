import React, {useState, useEffect, useContext} from 'react';
import { Icon, ListItem, Text, Button, Divider } from '@ui-kitten/components';
import {TrashIcon} from '../components/icons';
import { View, FlatList, Dimensions, StyleSheet, Image, Alert} from 'react-native';
import { getUserNotification, deleteNotifications} from '../services/user-auth';
import * as firebase from 'firebase';
import { useFocusEffect } from '@react-navigation/native';
import {LoadingList} from '../components/skeleton-loaders';
import {Animated} from "react-native";
import {LoaderContext} from '../components/loader-context';
import { showToastr } from "../services/toastr";

/*  Todo List
    [ + ] RenderItem ı customize et ve viewed false olanları bold yap.
    [ + ] Seç ve seçilenleri sil. Arayüz kurgusu tamamm 
    [ + ] read yapılan doc'ları  viewed = true yap. 
*/

export const Notification = (navigation) => {
    const [animatedValue, setAnimatedValue] = useState(new Animated.Value(0))
    const [selectedNotification, setSelectedNotification] = useState([]);    
    const screenWidth = Dimensions.get('screen').width;
    const [notification, setNotifications] = useState([]);
    const [onload, setLoad] = useState(true);
    const {visible, setVisible} = useContext(LoaderContext);

    /* Notification time since calculater */
    const timeSince = (date) => {
        const serverDateTime = new Date(firebase.firestore.Timestamp.now().toDate());
        const seconds = Math.floor((serverDateTime - date) / 1000);
        let  interval = seconds / 31536000;
    
        if (interval > 1) {
        return Math.floor(interval) + " y.";
        }
        interval = seconds / 2592000;
        if (interval > 1) {
        return Math.floor(interval) + " ay.";
        }
        interval = seconds / 86400;
        if (interval > 1) {
        return Math.floor(interval) + " gn.";
        }
        interval = seconds / 3600;
        if (interval > 1) {
        return Math.floor(interval) + " sa.";
        }
        interval = seconds / 60;
        if (interval > 1) {
        return Math.floor(interval) + " dk.";
        }
        return Math.floor(seconds) + " sn.";
    
    }
    /* Toggle header tool  */
    const toggleHeaderTool = () => {
        const  animationToValue = selectedNotification.length > 0 ? 1 : 0;
        Animated.timing(animatedValue, {
            toValue: animationToValue,
            duration: 500,
            useNativeDriver: true    
          }).start()
    };
    /* In press in trash button */
    const onTrash = () => {
        Alert.alert("Onay", "İşlem iptal edilecek emin misiniz ?", [
            {
              text: "Hayır",
              onPress: () => null,
              style: "cancel"
            }, {  
                 text: "Tamam", onPress: () => { 
                    /*
                        Promise içinde state güncellenmesinde sorun var mantığını anlamak için:
                        https://ysfaran.github.io/blog/post/0002-use-state-with-promise/
                    */
                    deleteNotifications(selectedNotification).then(r => {
                        console.log(r);
                        console.log(r, "DELETEEEE")
                        /* Remove id in selected notifications and reset notifications */
                        const _clnntfy = notification.filter(e => !selectedNotification.includes(e.id))
                        setNotifications(_clnntfy);
                        setSelectedNotification([]);
                        toggleHeaderTool();
                        
                    }).catch(() => {
                        showToastr("Beklenmedik bir sorun oldu.", "error");
                    })
               }
            }
          ]);
          return true;
    }

    const EmptyMessage = (): React.ReactElement => {
        return (
          <View style={styles.emptyView}>
            <Image source={require('../assets/images/no-message.png')} style={{width: 150,height: 150}}/>
            <Text category='h4' style={{alignSelf:'center'}}>Bildirim Bulunamadı. </Text>
            <Text appearance='hint' style={{paddingTop:10}}>Bir bildirim aldığınızda burada görüntüleyebilirsiniz.</Text>
          </View>
        )
    }

    const styles = StyleSheet.create({
            notificationTool: {
                transform: [
                {
                    translateY: animatedValue.interpolate({
                    inputRange: [0, 1],
                    outputRange: [-600, 0]
                    })
                }
                ],
                height: 50,
                width: screenWidth,
                margin: 0,
                position:'absolute',
                zIndex:2,
                borderRadius: 5,
                backgroundColor: "rgba(0,0,0,0)",
                justifyContent: 'center',                
        },
        emptyView: {
            flex: 1,
            flexDirection: 'column',
            justifyContent: 'center',
            alignContent: 'center',
            alignItems: 'center',
            alignSelf: 'center',
            backgroundColor: '#fff'
        }
    })

    const renderItemIcon = (id) => {
        const isSelected = selectedNotification.find(f => f == id); 
        return (
            !isSelected ? <Icon style={{width: 32, height: 32}} fill={'#ee5253'} name='bell-outline'/> : <Icon style={{width: 32, height: 32}} fill={'#ee5253'} name='checkmark-outline'/>   
        )
    }

    const onSelect = (id) => {
        const idx = selectedNotification.findIndex(f => f == id);
        const sn_ = selectedNotification;
        idx < 0 ? sn_.push(id) : sn_.splice(idx, 1)
        toggleHeaderTool();
        setSelectedNotification(sn_);
    }

    const renderTimeSince = (item) => {
        const notification_date = new Date(item.date.seconds * 1000)        
        return (
            <Text style={{fontSize:10, fontWeight: item.viewed ? 'normal' : 'bold'}}>{timeSince(notification_date)}</Text>
        );
    }

    const renderItem = ({ item }) => {
        return (
            <ListItem
                key={item.id}
                title={`${item.title}`}
                description={`${item.message}`}
                delayPressIn={0}
                onPress={() => onSelect(item.id)}
                accessoryLeft={() => renderItemIcon(item.id)}
                accessoryRight={() => renderTimeSince(item)}
            />
        )
    }

    useEffect(() => {
        setLoad(true)
        return () => {}
    }, [navigation])

    useFocusEffect(
        React.useCallback(() => {
            const unsubscribe =  (async () => {
                const data = await getUserNotification();
                setNotifications(data);
                setLoad(false)
            })()
            return () => unsubscribe;
        }, [navigation])
    )

    return (
        <View style={{flex: 1, backgroundColor:'#fff', flexGrow:1}}>
            <Text category='h5' style={{alignSelf:'center', paddingTop:10}}>BİLDİRİMLER</Text>
            <Divider></Divider>
            <Animated.View style={styles.notificationTool}>
                <View style={{ flex: 1, flexDirection: 'row', alignSelf:'flex-end'}}>
                    <Button onPress={onTrash} delayPressIn={0} appearance='ghost' style={{width:50, height:50}} accessoryLeft={TrashIcon}/>
                </View>
            </Animated.View> 

        <View style={{flex: 1, paddingTop:20}}>  
            {
                onload && <LoadingList></LoadingList>
            }
             
            {notification.length == 0 ? <EmptyMessage></EmptyMessage> : <FlatList
                data={notification}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                ListEmptyComponent={EmptyMessage}
            />}
        </View>
      </View>

    );
}

