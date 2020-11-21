import React from 'react';
import { StyleSheet, View, TouchableOpacity} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import {Card, Text, Button} from '@ui-kitten/components';
import {CameraOutlineIcon, TrashIcon} from '../../../components/icons';
import { ImageOverlay } from '../../../components/image-overlay.component';

const removeCoverPhoto = (props) => {
    props.setCoverPhoto('')
    props._onChangeCoverState('')
}
const CoverImage = (props): React.ReactElement => (
    <TouchableOpacity onPress={props.onChooseImagePress} activeOpacity={1}>
        <ImageOverlay
        style={styles.overlayHeader}
        source={{uri: props.url} }>
            <View style={styles.coverButtonsContainer}>
                <Button
                    onPress={() => removeCoverPhoto(props)}
                    accessoryLeft={TrashIcon}
                    appearance='ghost'
                    status='control'
                    style={styles.changeCoverButton}>
                    SİL
                </Button>
            </View>
        </ImageOverlay>
    </TouchableOpacity>
)

const CoverImageButton = (props): React.ReactElement  => (
    <View style={styles.container}>
    <View style={styles.coverImageCol}>
    <TouchableOpacity onPress={props.onChooseImagePress} activeOpacity={1}>
        <Card status='danger' onPress={props.onChooseImagePress} style={styles.coverImageCard}>
            <CameraOutlineIcon alignSelf={'center'} fill={'#666'} width={50} height={50}></CameraOutlineIcon>
            <Text style={styles.coverText}>Kapak Fotoğrafı Yükle</Text>
        </Card>
    </TouchableOpacity>
       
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

    
    _onChangeCoverState = (uri) => {
        this.setState({eventModel: {...this.state.eventModel, cover: uri }})
    }
    onChooseImagePress = async () => {
        // From libary
        let result = await ImagePicker.launchImageLibraryAsync();
        if (!result.cancelled) {
          this.props.setCoverPhoto(result.uri);
          this._onChangeCoverState(result.uri)
         // this.setState({eventModel: {...this.state.eventModel, cover: result.uri }})
        }
    }
 
    render() {
        return(
          this.state.eventModel.cover ? <CoverImage _onChangeCoverState={this._onChangeCoverState} setCoverPhoto={this.props.setCoverPhoto} onChooseImagePress={this.onChooseImagePress} url={this.state.eventModel.cover}></CoverImage> : <CoverImageButton onChooseImagePress={this.onChooseImagePress}></CoverImageButton>
        )
    }
}
/* Style */
const styles = StyleSheet.create({
    container: {
        flex:1
    },
    coverImageCard: {
        alignContent: 'center',
        height: 120,
        borderTopWidth: 0,
      },
    coverImageCol: {
        flex: 0.5,
        flexDirection: "column",
        margin: 5,
        justifyContent: 'flex-start',
        alignContent: 'flex-start'
    },
    coverText: {
        textAlignVertical: "center",
        textAlign: 'center',
        marginTop: 5
    },
    overlayHeader: {
        paddingVertical: 24,
        alignItems: 'stretch',
        minHeight: 250
      },
    coverButtonsContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    },
    changeCoverButton: {
        flex: 1,
        alignSelf: 'flex-end',
        justifyContent:'center',
        alignItems: 'center',
    },
})