import React from 'react'
import { View, Text } from 'react-native'
import {Button} from '@ui-kitten/components'
import {LeftBackButton} from '../components/icons'

export const ScreenHeader =  (props): React.ReactElement => {
  return (
    <View style={{   
        height:50,
        flexDirection:'row', 
        backgroundColor:'#fff', 
        marginBottom:10
      }}>
      <View>
        <Button appearance='ghost' onPress={() => {
          props.backPress && props.backPress();
        }} status='basic' style={{borderRadius:0}} accessoryLeft={LeftBackButton}></Button>   
      </View>
      <View style={{justifyContent:'center'}}>
        {props.title && <Text style={{fontSize:17, color:'#666', fontWeight:'600'}}>{props.title}</Text>}
      </View>
    </View>
  )
}
