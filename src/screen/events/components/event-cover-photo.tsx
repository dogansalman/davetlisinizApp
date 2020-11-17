import React from 'react';
import { StyleSheet, View} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import {Card, Text} from '@ui-kitten/components';
import {CameraOutlineIcon} from '../../../components/icons';
import { ImageOverlay } from '../../../components/image-overlay.component';

const CoverImage = (uri): React.ReactElement => (
    <ImageOverlay
        style={styles.itemHeader}
        source={uri}>
        <Text
        style={styles.itemTitle}
        category='h4'
        status='control'>
            DENEME
        </Text>
    </ImageOverlay>
  );

const CoverImageButton = (onChooseImagePress): React.ReactElement  => (
    <View style={styles.container}>
    <View style={styles.typeColumn}>
        <Card status='danger' style={styles.typeCard} onPress={onChooseImagePress}>
            <CameraOutlineIcon alignSelf={'center'} fill={'#666'} width={50} height={50}></CameraOutlineIcon>
            <Text style={styles.typeText}>Kapak Fotoğrafı Yükle</Text>
        </Card>
    </View>
    </View>
)

export default class EventCoverPhoto extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            eventModel: props.eventModel
        }
    }

    onChooseImagePress = async () => {
        // From libary
        let result = await ImagePicker.launchImageLibraryAsync();
        if (!result.cancelled) {
          this.props.setCoverPhoto(result.uri);
          this.setState({eventModel: {...this.state.eventModel, cover: result.uri }})
        }
    }
 

    render() {
        const cover = this.state.eventModel.cover;
        return(
          cover ? <CoverImage url={cover}></CoverImage> : <CoverImageButton onChooseImagePress={this.onChooseImagePress}></CoverImageButton>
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
    itemHeader: {
        minHeight: 220,
    },
    itemTitle: {
        position: 'absolute',
        left: 24,
        bottom: 24,
    },
})