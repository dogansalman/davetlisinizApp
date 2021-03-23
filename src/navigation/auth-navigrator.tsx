import React, {useState, useContext, useEffect} from 'react';
import {HomeNavigateStacks} from './home-stack';
import SignInStack from './signin-stack';
import {VerificationWithStack} from '../navigation/home-stack';
import * as firebase from 'firebase/app';
import 'firebase/firestore';
import * as FirebaseCore from 'expo-firebase-core';
import {LoaderContext} from '../components/loader-context';
import {UserProfileContext} from '../components/profile-context';
import {getDeviceToken} from '../services/user-auth';
import {observeUserProfile} from '../services/user-auth';
import {GoogleSignin,statusCodes} from '@react-native-google-signin/google-signin';

export const AuthNavigator = (props): React.ReactElement => {
  const {profile, setProfile} = useContext(UserProfileContext);
  const {setVisible} = useContext(LoaderContext);

  let unsubscrineProfile;
  const [verificated, setVerificated] = useState(false);
  const [loadEnd, setloadEnd] = useState(false);

  useEffect(() => {
    setVisible(true);

    // Init firebase
    firebase.initializeApp(FirebaseCore.DEFAULT_APP_OPTIONS);

    //Auth states
    firebase.auth().onAuthStateChanged((currentUser) => {
      if (currentUser) {
        // Get and save device token for fcm notification
        getDeviceToken();

        unsubscrineProfile = observeUserProfile().onSnapshot((r) => {
          const userProfile = r.data();
          setProfile(userProfile);
          setVerificated(userProfile.verificated);
          setloadEnd(true);
        });
      } else {
        /* unsubscribe on user logout */
        if (unsubscrineProfile) unsubscrineProfile();
        setProfile(false);
        setVerificated(false);
        setloadEnd(true);
      }
    });

    //Init GoogleSignIn

    GoogleSignin.configure({ // what API you want to access on behalf of the user, default is email and profile
      webClientId:
        '729248088839-ft97l9fb3mmmjtpjpk3d25sc79fb3enh.apps.googleusercontent.com', // client ID of type WEB for your server (needed to verify user ID and offline access)
      offlineAccess: true, // if you want to access Google API on behalf of the user FROM YOUR SERVER
    });

    

    return () => {};
  }, []);

  const renderStacksConditional = () => {
    const isLoggedIn = profile;
    const isVerified = verificated;

    if (loadEnd) {
      if (isLoggedIn && isVerified) {
        return <HomeNavigateStacks />;
      } else {
        if (isLoggedIn && !isVerified) {
          return <VerificationWithStack />;
        }
      }
      if (!isLoggedIn) {
        return <SignInStack />;
      }
    } else {
      return null;
    }
  };

  return renderStacksConditional();
};
