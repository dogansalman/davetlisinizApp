import React from 'react'
import { Dimensions, StyleSheet, ImageBackground } from 'react-native'
import { ImageManipulator } from 'expo-image-crop'


interface Props {
    uri?: string;
    setUri: (uri: string) => void;
    isVisible: boolean;
    onSelection: (uri: string) => void;
    onToggle: () => void;
  }

export const ImageManipulation = (props): React.ReactElement<Props> => {
    const { uri, setUri, isVisible, onSelection, onToggle } = props
    const { width, height } = Dimensions.get('window')
    const styles = StyleSheet.create({
        imageCoverBackground: {
            justifyContent: 'center', 
            padding: 20, 
            alignItems: 'center', 
            height,
            width, 
            backgroundColor: 'black',
        }
    })
    return (
        <ImageBackground resizeMode="contain" style={styles.imageCoverBackground} source={{ uri }}>
            <ImageManipulator
                btnTexts={{crop: 'Kes', rotate:'Döndür', done:'Tamam', processing: 'Bekleyin'}}
                photo={{ uri }}
                isVisible={isVisible}
                onPictureChoosed={({ uri: uriM, description: description}) => {
                    // TODO .....
                    console.log(uri , description)
                    //onSelection(uriM)
                }}
                onToggleModal={() => onToggle()}
            />
        </ImageBackground>
    )

}

export default ImageManipulation
