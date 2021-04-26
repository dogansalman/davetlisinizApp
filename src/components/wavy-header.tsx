import { View } from 'react-native';
import React from 'react';
import Svg, { Path } from "react-native-svg"
/* 
Wawes Svg 
https://getwaves.io/
*/
export const WavyHeader = ({  
    customStyles,
    customHeight,
    customTop,
    customBgColor,
    customWavePattern }) => {
    return (
        <View style={customStyles}>
            <View style={customStyles}>
                <View style={{ backgroundColor: customBgColor, height: customHeight }}>
                    <Svg
                        height="60%"
                        width="100%"
                        viewBox="0 0 1440 320"
                        style={{ position: 'absolute', top: customTop }}
                    >
                        <Path fill={customBgColor} d={customWavePattern} />
                    </Svg>
                </View>
            </View>
        </View>
    );
}