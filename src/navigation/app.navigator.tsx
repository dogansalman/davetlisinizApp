import React, {useEffect, useContext} from 'react';
import {AuthNavigator} from './auth-navigrator'
import { LoaderContext } from '../components/loader-context';
import NetInfo from '@react-native-community/netinfo';
import { showToastr } from '../services/toastr';


export const AppNavigator = () => {

  const {visible, setVisible} = useContext(LoaderContext);
  /* Listening network connection  */
  useEffect(() => {
      NetInfo.addEventListener(state => {
        setTimeout(() => {
          NetInfo.fetch().then(state => {
            if(!state.isInternetReachable || !state.isConnected) {
              setVisible(false)
              showToastr('Bağlantınızı kontrol ediniz.', 'error');
            }
          });
        }, 1000)
      });
  }, []);

  return (
    <AuthNavigator></AuthNavigator>
  )
}
