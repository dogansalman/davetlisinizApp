import React from 'react'
import ContentLoader, { Rect, Circle } from 'react-content-loader/native';
import { Dimensions, View} from 'react-native';

/*
Docs: https://skeletonreact.com/

*/
const SkeletonContactLoader = (props): React.ReactElement => (
  <ContentLoader speed={1} style={{justifyContent:'flex-start'}} viewBox="0 0 450 465" height={450} width={Dimensions.get('screen').width} {...props}>

    <Circle cx="20" cy="8" r="8" />
    <Rect x="35" y="0" rx="5" ry="5" width={(Dimensions.get('screen').width - 60)} height="20" />
    
    <Circle cx="20" cy="70" r="8" />
    <Rect x="35" y="60" rx="5" ry="5" width={(Dimensions.get('screen').width - 60)} height="20" />
    
    <Circle cx="20" cy="127" r="8" />
    <Rect x="35" y="120" rx="5" ry="5" width={(Dimensions.get('screen').width - 60)} height="20" />

    <Circle cx="20" cy="184" r="8" />
    <Rect x="35" y="177" rx="5" ry="5" width={(Dimensions.get('screen').width - 60)} height="20" />

    <Circle cx="20" cy="241" r="8" />
    <Rect x="35" y="234" rx="5" ry="5" width={(Dimensions.get('screen').width - 60)} height="20" />

    <Circle cx="20" cy="298" r="8" />
    <Rect x="35" y="291" rx="5" ry="5" width={(Dimensions.get('screen').width - 60)} height="20" />

    <Circle cx="20" cy="355" r="8" />
    <Rect x="35" y="348" rx="5" ry="5" width={(Dimensions.get('screen').width - 60)} height="20" />

    <Circle cx="20" cy="412" r="8" />
    <Rect x="35" y="405" rx="5" ry="5" width={(Dimensions.get('screen').width - 60)} height="20" />

    <Circle cx="20" cy="469" r="8" />
    <Rect x="35" y="462" rx="5" ry="5" width={(Dimensions.get('screen').width - 60)} height="20" />

  </ContentLoader>
)
export const LoadingList = (props): React.ReactElement => {
  return (
    <View style={{ 
            top: props.top || 40,
            alignItems: 'flex-start',
            alignSelf: 'flex-start',
            justifyContent: 'flex-start',
            alignContent: 'flex-start',
            backgroundColor: '#ffffff',
            width: Dimensions.get("screen").width,
            height: Dimensions.get("screen").height - 40
          }}>
          <SkeletonContactLoader></SkeletonContactLoader>
      </View>
   )
};

export const LoadingCard = (): React.ReactElement => {
  return (
    <ContentLoader speed={1} viewBox="0 0 500 420" height={420} width={500}>
      <Rect x="16" y="17" rx="0" ry="0" width="360" height="200" />
      <Circle cx="35" cy="248" r="20" />
      <Rect x="69" y="229" rx="2" ry="2" width="275" height="15" />
      <Rect x="69" y="253" rx="2" ry="2" width="140" height="15" />
    </ContentLoader>

  )
}

export const LoadingPost = (): React.ReactElement => {
  return (
    <ContentLoader
      speed={1}
      width={476}
      height={260}
      viewBox="0 0 476 260"
      backgroundColor="#f3f3f3"
      foregroundColor="#dbdbdb">
      <Rect x="10" y="5" rx="0" ry="0" width="100" height="100" /> 
      <Rect x="120" y="5" rx="0" ry="0" width="100" height="100" /> 
      <Rect x="230" y="5" rx="0" ry="0" width="100" height="100" /> 
      <Rect x="10" y="140" rx="0" ry="0" width="100" height="100" /> 
      <Rect x="120" y="140" rx="0" ry="0" width="100" height="100" /> 
      <Rect x="230" y="140" rx="0" ry="0" width="100" height="100" /> 
      <Rect x="340" y="5" rx="0" ry="0" width="100" height="100" /> 
      <Rect x="340" y="140" rx="0" ry="0" width="100" height="100" /> 
      <Rect x="10" y="115" rx="0" ry="0" width="90" height="9" /> 
      <Rect x="120" y="115" rx="0" ry="0" width="90" height="9" /> 
      <Rect x="230" y="115" rx="0" ry="0" width="90" height="9" /> 
      <Rect x="340" y="115" rx="0" ry="0" width="90" height="9" /> 
      <Rect x="10" y="252" rx="0" ry="0" width="90" height="9" /> 
      <Rect x="120" y="252" rx="0" ry="0" width="90" height="9" /> 
      <Rect x="230" y="252" rx="0" ry="0" width="90" height="9" /> 
      <Rect x="340" y="252" rx="0" ry="0" width="90" height="9" />
    </ContentLoader>
  )
}