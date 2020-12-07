import React, {useState, useContext, useEffect} from 'react'
import HomeNavigateStacks from './home-stack'
import SignInStack from './signin-stack'
import {VerificationWithStack} from '../navigation/home-stack'
import * as firebase from 'firebase/app';
import 'firebase/firestore';
import  * as firebaseConfig from '../../firebase-web-config.json';
import loaderContext from '../components/loader-context'
import UserContext from '../components/user-context';
import {observeUserProfile} from '../services/user-auth';

export const AuthNavigator = (props): React.ReactElement => {

  const contextUser = useContext(UserContext)
  const contextLoader = useContext(loaderContext);

  let unsubscrineProfile;
  const [verificated, setVerificated] = useState(false);
  const [loadEnd, setloadEnd] = useState(false)

  useEffect(() => {
    contextLoader.setVisible({visible: true})
    
   
    /* TODO: 
      Authstatechange içerisinde verification state için dinliyoruz ancak burada app her açıldığında user bilgisini get edip userContext in user state'ine set
      etmek gerekiyor. Bu user bilgilerini sağda solda kullanabiliriz. 
      
    */

    // Init firebase
    firebase.initializeApp(firebaseConfig);
  
    // Auth states
    firebase.auth().onAuthStateChanged(currentUser => {
      if(currentUser) {
        unsubscrineProfile = observeUserProfile().onSnapshot(r => {
          const userProfile = r.data();
          contextUser.setUser(userProfile)
          setVerificated(userProfile.verificated)
          setloadEnd(true)
        })
      } else {
        /* unsubscribe on user logout */
        if(unsubscrineProfile) unsubscrineProfile();
        contextUser.setUser(null);
        setVerificated(false);
        setloadEnd(true)
      }
    })
  
    return () => {}
  }, [])

  const renderStacksConditional = () => {
    const isLoggedIn = contextUser.user;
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
