
import React, { useState, useEffect, createContext, Component } from 'react'
import {HomeNavigateStacks} from './home-stack'
import SignInStack from './signin-stack'
import * as firebase from 'firebase'
import  * as firebaseConfig from '../../firebase-web-config.json';


let authSubscriber = null;



export default class AuthNavigator extends Component {  
    

  
  componentDidMount = () => {
  
   
    firebase.initializeApp(firebaseConfig);
   

  
    
    firebase.auth().onAuthStateChanged(auth => {
      if(auth) {
        console.log("giris yapilmis")
        authSubscriber = auth;
      } else {
        console.log("giris yapilmamis")
        authSubscriber = {};
      }
    })
  }

  render() {
    const AuthContext = React.createContext({
      isLoggedIn: false,
      user: null
    })

    return authSubscriber ? (
      <AuthContext.Provider value={authSubscriber}>
          <HomeNavigateStacks />
      </AuthContext.Provider>
    ) : (
      <SignInStack />
    )
  }
  }