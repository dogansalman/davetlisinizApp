import React, { useState } from 'react';
import { Dimensions, TouchableOpacity, ImageBackground } from 'react-native';
import { ExpoImageManipulator } from 'react-native-expo-image-cropper'



export const ImageManipulation = (props) => {
    const { width, height } = Dimensions.get('window');

    return (
        <ImageBackground
            resizeMode="contain"
            style={{
                justifyContent: 'center', padding: 0, alignItems: 'center', height, width, backgroundColor: 'black',
            }}
            source={ props.uri }
        >
            <TouchableOpacity  onPress={props.toggleImageCropModal()} />
            <ExpoImageManipulator
                photo={{uri: 'https://media.sproutsocial.com/uploads/2017/02/10x-featured-social-media-image-size.png'}}
                isVisible={props.showImageCropModal}
                onPictureChoosed={(data) => {
                    console.log(data, "image src")
                }}
                onToggleModal={props.toggleImageCropModal}
                saveOptions={{
                    compress: 1,
                    format: 'png',
                    base64: true,
                }}
            />
        </ImageBackground>

    )
}

