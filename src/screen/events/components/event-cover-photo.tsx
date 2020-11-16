import React from 'react';
import { StyleSheet, View} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import {Card, Text} from '@ui-kitten/components';
import {CameraOutlineIcon} from '../../../components/icons';

export default class EventCoverPhoto extends React.Component {
    constructor(props) {
        super(props);
    }

    render() {
        return(
            <View style={styles.container}>
                 <View style={styles.typeColumn}>
                <Card status='danger' style={styles.typeCard}>
                  <CameraOutlineIcon alignSelf={'center'} fill={'#666'} width={50} height={50}></CameraOutlineIcon>
                  <Text style={styles.typeText}>Kapak Fotoğrafı Yükle</Text>
                </Card>
              </View>
            </View>
        )
    }
}
/* Style */
const styles = StyleSheet.create({
    container: {
        flex:1
    },
    button: {
        alignItems: 'center',
        height:120,

    },
    typeCard: {
        alignContent: 'center',
        height: 120,
        borderTopWidth: 0,
      },
    typeColumn: {
    flex: 0.5,
    flexDirection: "column",
    margin: 5,
    justifyContent: 'flex-start',
    alignContent: 'flex-start'
    },
    typeText: {
    textAlignVertical: "center",
    textAlign: 'center',
    marginTop: 5
    },
})