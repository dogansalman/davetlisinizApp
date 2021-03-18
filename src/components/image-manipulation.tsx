import React from 'react'
import { Dimensions, StyleSheet, ImageBackground } from 'react-native'
import { ImageManipulator } from 'expo-image-crop'


interface Props {
    uri?: string;
    setUri: (uri: string) => void;
    isVisible: boolean;
    onSelection: (uri: string) => void;
  }

export const ImageManipulation = (props): React.ReactElement<Props> => {
    const { uri, setUri, isVisible, setVisible, onSelection } = props
    //const { uri, setUri, isVisible, setVisible, doneButtonPress } = props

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
                photo={{ uri }}
                isVisible={isVisible}
                onPictureChoosed={({ uri: uriM }) => setUri(uriM)}
                onToggleModal={() => {
                    setVisible(!isVisible)
                    onSelection(uri)
                }}
            />
        </ImageBackground>
    )

}

export default ImageManipulation
// export default class ImageManipulation  extends React.Component {
//     state = {
//         isVisible: false,
//         uri: 'https://i.pinimg.com/originals/39/42/a1/3942a180299d5b9587c2aa8e09d91ecf.jpg',
//     }
//     onToggleModal = () => {
//         const { isVisible } = this.state
//         this.setState({ isVisible: !isVisible })
//     }
//     render() {
//         const { uri, isVisible } = this.state
//         const { width, height } = Dimensions.get('window')
//         return (
//             <ImageBackground
//                 resizeMode="contain"
//                 style={{
//                     justifyContent: 'center', padding: 20, alignItems: 'center', height, width, backgroundColor: 'black',
//                 }}
//                 source={{ uri }}
//             >
//                 <Button title="Open Image Editor" onPress={() => this.setState({ isVisible: true })} />
//                 <ImageManipulator
//                     photo={{ uri }}
//                     isVisible={true}
//                     onPictureChoosed={({ uri: uriM }) => this.setState({ uri: uriM })}
//                     onToggleModal={this.onToggleModal}
//                 />
//             </ImageBackground>
//         )
//     }
// }

