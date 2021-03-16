import React, {useContext} from 'react'
import { ScrollView, StyleSheet, SafeAreaView, View, Dimensions, Image } from 'react-native'
import { Text, Button, Icon, IconElement } from '@ui-kitten/components';
import {LoaderContext} from "../components/loader-context";


const { width, height } = Dimensions.get('screen');
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor:'#fff'
    },
    inView: {
        width: width,
        height: height,
        alignContent:'center',
        alignItems:'center',
        alignSelf:'center',
        justifyContent:'center',
        padding:20
    },
    inText: {
        marginTop:20
    }
})

const LeftBackButton = (): IconElement => (
    <Icon style={{width: 25, height: 25}} fill={'#666'} name='arrow-ios-back-outline'/>
  )

export const IntoScreen = () => {
    const {setVisible} = useContext(LoaderContext);
    setVisible(false)
    return (
        <SafeAreaView style={styles.container}>
            <View style={{flexDirection:'row', justifyContent:'space-between', marginTop:5}}>
                <Button delayPressIn={0} appearance="ghost" accessoryLeft={LeftBackButton} status="basic"></Button>
                <Button delayPressIn={0} appearance="ghost"  status="basic">Geç</Button>
            </View>
            <ScrollView
                horizontal={true}
                pagingEnabled={true}
                showsHorizontalScrollIndicator={true}>
                <View style={styles.inView}>
                    <Image style={{width: 200, height: 200 }} source={require('../assets/images/intro-1.gif')}></Image>
                    <Text style={styles.inText} category='h3'>Lorem ipsum sit amet1</Text>
                    <Text style={styles.inText} category='p2'>
                    lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat
                    </Text>
                </View>

                <View style={styles.inView}>
                    <Text style={styles.inText} category='h3'>Lorem ipsum sit amet1</Text>
                    <Text style={styles.inText} category='p2'>
                    lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat
                    </Text>
                    <Image style={{width: 250, height: 250 }} source={require('../assets/images/intro-2.gif')}></Image>             
                </View>

                <View style={styles.inView}>
                    <Image style={{width: 200, height: 200 }} source={require('../assets/images/intro-3.gif')}></Image>
                    <Text style={styles.inText} category='h3'>Lorem ipsum sit amet1</Text>
                    <Text style={styles.inText} category='p2'>
                    lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat
                    </Text>
                </View>

            </ScrollView>
            <View style={{marginTop:10, borderRadius:0,  shadowRadius:0, borderTopEndRadius:0}}>
                <Button  status='primary'>İleri</Button>
            </View>   
            
        </SafeAreaView>
    )



}
