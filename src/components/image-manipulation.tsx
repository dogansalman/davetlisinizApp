import React from 'react'
import { Dimensions, StyleSheet, ImageBackground } from 'react-native'
import { ImageManipulator } from 'expo-image-crop'


interface Props {
    uri?: string;
    setUri: (uri: string) => void;
    isVisible: boolean;
    showDescription: boolean;
    onSelection: (uri: string) => void;
    onToggle: () => void;
  }

export const ImageManipulation = (props): React.ReactElement<Props> => {
    const { uri, setUri, isVisible, onSelection, onToggle, showDescription } = props
    const { width, height } = Dimensions.get('window')
    const styles = StyleSheet.create({
        imageCoverBackground: {
            justifyContent: 'center', 
            padding: 0, 
            alignItems: 'center', 
            height,
            width, 
            backgroundColor: 'black',
            position:'absolute',
            zIndex:20,
            top:0
        }
    })
    return (
        <ImageBackground resizeMode="contain" style={styles.imageCoverBackground} source={{ uri }}>
            <ImageManipulator
                btnTexts={{crop: 'Kes', rotate:'Döndür', done:'Tamam', processing: 'Bekleyin'}}
                photo={{ uri }}
                isVisible={isVisible}
                showDescription={props.showDescription}
                onPictureChoosed={({ uri: uriM, description: description}) => {
                    onSelection(uriM, description)
                }}
                onToggleModal={() => onToggle()}
            />
        </ImageBackground>
    )

}

export default ImageManipulation
