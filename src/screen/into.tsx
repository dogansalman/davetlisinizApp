import React, {useState, useRef, useContext, useEffect} from 'react'
import { ScrollView, StyleSheet, SafeAreaView, View, Dimensions, Image } from 'react-native'
import { Text, Button, Icon, IconElement } from '@ui-kitten/components';
import { LoaderContext } from "../components/loader-context";
import AsyncStorage from '@react-native-async-storage/async-storage';  
import LottieView from 'lottie-react-native';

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
    },
    indicatorContainer: {
        flexDirection:'row',
        justifyContent:'center'
    },
    indicatorStyle: {
        height:14,
        width:14, 
        marginRight:7, 
        marginBottom:12, 
        borderRadius:14
    }
})


export const IntoScreen = (props) => {
    const [viewIndex, setViewIndex] = useState(0)
    let scrollViewRef = useRef();
    const contextLoader = useContext(LoaderContext);
    

    useEffect(() => {
        contextLoader.setVisible(false)
        return () => {}
    }, [])


    const skipToLogin = async () => {
        try {
          await AsyncStorage.setItem("@applaunched992", "launched")
          props.navigation.navigate('Login')
        } catch (e) {
          // saving error
        }
      }

    /* ScrollView Scrolling End Event */
    const _onMomentumScrollEnd = ({ nativeEvent }: any) => {
        // Set ScrollView View Index
        const index = Math.round(nativeEvent.contentOffset.x / width);
        setViewIndex(index)
    }

    /* On ScrollView Change Scroll */
    const onScrollChange = (index, is_back = false) => {
        const changedIndex = is_back ? viewIndex - index : viewIndex + index

        if (changedIndex < 0 || changedIndex >= 3) {
            skipToLogin()
        }
        setViewIndex(changedIndex)
        scrollViewRef.current.scrollTo({ x: changedIndex * width, animated: true });
    };

    const LeftBackButton = (): IconElement => (
        <Icon style={{width: 25, height: 25}} fill={'#666'} name='arrow-ios-back-outline'/>
    )

    /* Bottom custom indicator */
    const BottomIndicator = (): React.ReactElement => {
        const activeColor = '#EE5253';
        const color = '#ffa29b';
        return (
            <View style={styles.indicatorContainer}>
                <View style={[styles.indicatorStyle, {backgroundColor: viewIndex == 0 ? activeColor : color}]}></View>
                <View style={[styles.indicatorStyle, {backgroundColor: viewIndex == 1 ? activeColor : color}]}></View>
                <View style={[styles.indicatorStyle, {backgroundColor: viewIndex == 2 ? activeColor : color}]}></View>
            </View>
        )
    }

    return (
        <SafeAreaView style={styles.container}>
            <View style={{flexDirection:'row', justifyContent:'space-between', marginTop:5, height:60}}>
                <View>
                    {viewIndex > 0 && <Button delayPressIn={0} onPress={() => onScrollChange(1, true)} style={{margin:5}} appearance="ghost" size='large' accessoryLeft={LeftBackButton} status="basic"></Button>}
                </View>
                <View>
                    <Button onPress={skipToLogin} delayPressIn={0} status='basic' appearance="ghost" style={{margin:5}} size='large'>Atla</Button>
                </View>
            </View>
            <ScrollView
                horizontal={true}
                pagingEnabled={true}
                onMomentumScrollEnd={_onMomentumScrollEnd}
                ref={scrollViewRef}
                showsHorizontalScrollIndicator={false}>
                <View style={styles.inView}>
                    <View style={{ flex:.5, alignItems:'center', justifyContent:'center' }}>
                        <LottieView autoPlay={true} style={{height: 'auto',backgroundColor: '#fff'}} source={require('../assets/lottie/welcome.json')}/>
                    </View>
                    <View style={{flex:.5}}>
                        <Text style={styles.inText} category='h2'>DAVET OLUŞTURUN</Text>
                        <Text style={styles.inText} category='p1'>
                            Hemen davetinizi oluşturabilir ve yakınlarınızı haberdar edebilirsiniz.
                        </Text>
                        <Text style={styles.inText} category='p1'>
                            Sadece üç adım ile davetinizi ücretsiz ve kolayca oluşturun.
                        </Text>
                    </View>
                    
                </View>

                <View style={styles.inView}>
                    <View style={{flex:.5,  alignItems:'center', justifyContent:'center'}}>
                        <Text style={styles.inText} category='h1'>DAVET EDİN!</Text>
                        <Text style={styles.inText} category='p1'>
                            Rehberinizdeki kayıtlı yakınlarınıza hemen dijital davet gönderin.
                        </Text>
                        <Text style={styles.inText} category='p1'>
                            Dijital davetiyenizi sms ile hızlıca ulaştıralım. Üstelik ücretsiz!
                        </Text>
                    </View>
                    <View style={{flex:.5}}>
                        <LottieView autoPlay={true} style={{height: 'auto',backgroundColor: '#fff'}} source={require('../assets/lottie/alert.json')}/>
                    </View>
                </View>

                <View style={styles.inView}>
                    <View style={{flex:.5}}>
                        <LottieView autoPlay={true} style={{height: 'auto',backgroundColor: '#fff'}} source={require('../assets/lottie/share.json')}/>
                    </View>
                    <View style={{flex:.5}}>
                        <Text style={styles.inText} category='h1'>PAYLAŞIN !</Text>
                        <Text style={styles.inText} category='p1'>
                            Anılarınızı kolayca yakınlarınız ile paylaşın.
                        </Text>
                        <Text style={styles.inText} category='p1'>
                            Fotoğraflarınızı anlık olarak katılımcılarınız ile paylaşabilirsiniz.
                        </Text>
                        <Button style={{marginTop:20}} delayPressIn={0}  onPress={skipToLogin} status='primary'>HEMEN KAYIT OL</Button>
                    </View>
                </View>

            </ScrollView>
            <View style={{marginTop:10, borderRadius:0,  shadowRadius:0, borderTopEndRadius:0}}>
                <BottomIndicator></BottomIndicator>
               
            </View>   
            
        </SafeAreaView>
    )
}
