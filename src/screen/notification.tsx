import React, {useState} from 'react';
import { Icon, ListItem } from '@ui-kitten/components';
import { View, Text, FlatList} from 'react-native';
import { observeUserNotification } from '../services/user-auth';
import * as firebase from 'firebase';

export const Notification = (navigation) => {
    const [notification, setNotifications] = useState([]);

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

    React.useEffect(() => {
        observeUserNotification().onSnapshot(r => {
            const _notification = [];
            r.docs.forEach(r => {
                _notification.push(Object.assign(r.data(), {id:r.id}));
            });
            setNotifications(_notification)          
        })
        return () => {
        };
    }, [navigation])

    const renderItemIcon = (props) => (
        <Icon
        style={{width: 32, height: 32}}
        fill={'#ee5253'}
        name='bell-outline'
        />
    );

    const renderTimeSince = (date) => {
        const notification_date = new Date(date.seconds * 1000)        
        return (
            <Text style={{fontSize:10, fontWeight:'bold'}}>{timeSince(notification_date)}</Text>
        );
    }

    const renderItem = ({ item }) => {
        return (
            <ListItem
                key={item.id}
                title={`${item.title}`}
                description={`${item.message}`}
                accessoryLeft={renderItemIcon}
                accessoryRight={() => renderTimeSince(item.date)}
            />

        )
    }
    return (
        <View style={{flex: 1, backgroundColor:'#fff', flexGrow:1}}>
        <View style={{flex: 1, paddingTop:20}}>
            <FlatList
                data={notification}
                renderItem={renderItem}
                keyExtractor={item => item.id}
            />
        </View>
      </View>
    );
}
