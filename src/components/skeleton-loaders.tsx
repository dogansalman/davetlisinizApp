import React from 'react'
import ContentLoader, { Rect, Circle } from 'react-content-loader/native';
import { Dimensions, View} from 'react-native';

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
export const LoadingContacts = (): React.ReactElement => {
  return (
    <View style={{ 
            flex:1,
            top:240,
            position:'absolute',
            zIndex:22,
            alignItems: 'flex-start',
            alignSelf: 'flex-start',
            justifyContent: 'flex-start',
            alignContent: 'flex-start',
            backgroundColor: '#ffffff',
            width: Dimensions.get("screen").width,
            height: Dimensions.get("screen").height - 240
          }}>
          <SkeletonContactLoader></SkeletonContactLoader>
      </View>
   )
};