import React from 'react';
import { Button, Icon, List, ListItem } from '@ui-kitten/components';
import { Dimensions, View, Text} from 'react-native';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView } from 'react-native-gesture-handler';

const height = Dimensions.get('window').height;

const data = new Array(8).fill({
    title: 'Title for Item',
    description: 'Description for Item',
});

export const Notification = () => {

    const renderItemIcon = (props) => (
        <Icon {...props} name='bell-outline' />
    );
    const renderItem = ({ item, index }) => (
        <ListItem
            title={`${item.title} ${index + 1}`}
            description={`${item.description} ${index + 1}`}
            accessoryLeft={renderItemIcon}
        />
    );
    return (
        <View style={{flex: 1, backgroundColor:'#fff', flexGrow:1}}>
        <View style={{flex: 1, paddingTop:20}}>
            <List
                style={{backgroundColor:'#fff'}}
                data={data}
                renderItem={renderItem}
            />
        </View>
      </View>
    );
}
