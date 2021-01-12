import React, {useState} from 'react';
import { Icon, ListItem, Text } from '@ui-kitten/components';
import { View, FlatList} from 'react-native';
import { getUserNotification} from '../services/user-auth';
import * as firebase from 'firebase';
import { useFocusEffect } from '@react-navigation/native';
import {LoadingList} from '../components/skeleton-loaders';


/*  Todo List
    [ + ] RenderItem ı customize et ve viewed false olanları bold yap.
    [ - ] Uzun basma ile sil seçeneği göster bildirimi sildir.
    [ + ] read yapılan doc'ları  viewed = true yap. 
          cloud function içerisinde onRead bulunmuyor zaten bulunmaması normal geldi düşününce =)

*/

export const Notification = (navigation) => {
    
    const [notification, setNotifications] = useState([]);
    const [onload, setLoad] = useState(true);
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

    const EmptyMessage = (): React.ReactElement => {
        return (
          <View style={{
            flex: 1,
            flexDirection: 'column',
            justifyContent: 'center',
            alignContent: 'center',
            alignItems: 'center',
            alignSelf: 'center',
            backgroundColor: 'White'
          }}>
            
          <Text>Henüz bir bildiriminiz bulunmuyor.</Text>
          </View>
        )
    }


    useFocusEffect(
        React.useCallback(() => {
            setLoad(true)
            const unsubscribe =  (async () => {
                const data = await getUserNotification();
                setNotifications(data);
                setLoad(false)
            })()
            return () => unsubscribe;
        }, [navigation])
    )

    const renderItemIcon = (props) => (
        <Icon
        style={{width: 32, height: 32}}
        fill={'#ee5253'}
        name='bell-outline'
        />
    );

    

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
                accessoryLeft={renderItemIcon}
                accessoryRight={() => renderTimeSince(item)}
            />

        )
    }

    return (
        <View style={{flex: 1, backgroundColor:'#fff', flexGrow:1}}>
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

