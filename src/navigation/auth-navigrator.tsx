import React from 'react'
import {HomeNavigateStacks} from './home-stack'
import SignInStack from './signin-stack'
import * as firebase from 'firebase'
import  * as firebaseConfig from '../../firebase-web-config.json';

export default class AuthNavigator extends React.Component {  
 
  constructor(props) {
    super(props);
    this.state = {
      user: null
    };
    props.navigation.navigate('Verification')
  }
  componentDidMount = () => {   
    // Init firebase
    firebase.initializeApp(firebaseConfig);
    
    // Auth states
    firebase.auth().onAuthStateChanged(currentUser => {
      if(currentUser) {
        this.setState({user: currentUser})     
      } else {
        this.setState({user: null})
        this.forceUpdate();
      }
    })
  }

  render() {
    const isLoggedIn = this.state.user;
    
    return  isLoggedIn ? (
      <HomeNavigateStacks />
    ) : (
      <SignInStack />
    )
  }
  }
  

