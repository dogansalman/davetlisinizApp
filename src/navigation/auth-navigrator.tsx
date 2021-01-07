import React, {useState, useContext, useEffect} from 'react'
import {HomeNavigateStacks} from './home-stack'
import SignInStack from './signin-stack'
import {VerificationWithStack} from '../navigation/home-stack'
import * as firebase from 'firebase/app';
import 'firebase/firestore';
import  * as firebaseConfig from '../../firebase-web-config.json';
import {LoaderContext} from '../components/loader-context'
import {UserProfileContext } from '../components/profile-context';
import {getDeviceToken} from '../services/user-auth'
import {observeUserProfile} from '../services/user-auth';
import { async } from 'validate.js';

export const AuthNavigator = (props): React.ReactElement => {


  const {profile, setProfile} = useContext(UserProfileContext)

  const {setVisible} = useContext(LoaderContext);

  let unsubscrineProfile;
  const [verificated, setVerificated] = useState(false);
  const [loadEnd, setloadEnd] = useState(false)

  useEffect(() => {
    setVisible(true)
    // Init firebase
    firebase.initializeApp(firebaseConfig);
  
    // Auth states
    firebase.auth().onAuthStateChanged(currentUser => {
      if(currentUser) {

        // Get and save device token for fcm notification
        getDeviceToken().then(console.log)
        

        unsubscrineProfile = observeUserProfile().onSnapshot(r => {
          const userProfile = r.data();
          setProfile(userProfile)
          setVerificated(userProfile.verificated)
          setloadEnd(true)
        })
      } else {
        /* unsubscribe on user logout */
        if(unsubscrineProfile) unsubscrineProfile();
        setProfile(false)
        setVerificated(false);
        setloadEnd(true)
      }
    })
  
    return () => {}
  }, [])

  const renderStacksConditional = () => {
    const isLoggedIn = profile;
    const isVerified =  verificated;

    if(loadEnd) {
      
      if(isLoggedIn && isVerified) {
        return (<HomeNavigateStacks />)
      }  else {
        if(isLoggedIn && !isVerified) {
          return (<VerificationWithStack  />)
        } 
      } 
      if(!isLoggedIn) {
        return (<SignInStack />)
      } 
    } else {
      return null;
    }
  }

  return(
     renderStacksConditional()
  )

}
