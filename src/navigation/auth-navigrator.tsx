import React from 'react'
import {HomeNavigateStacks} from './home-stack'
import SignInStack from './signin-stack'
import Verification from '../screen/auth-user/verification';
import * as firebase from 'firebase'
import  * as firebaseConfig from '../../firebase-web-config.json';
import LoaderContext from '../components/loader-context';

export default class AuthNavigator extends React.Component {  

  static contextType = LoaderContext;
  
  constructor(props) {
    
    super(props);
    this.state = {
      user: null,
      verificated: false,
      authListener: false
    };
  }

  componentDidMount = () => {
    this.context.setVisible({visible: true})

    // Init firebase
    firebase.initializeApp(firebaseConfig);
   
    // Auth states
    firebase.auth().onAuthStateChanged(currentUser => {

      if(currentUser) {
        this.setState({user: currentUser})   
        // this.setState(state => ({...state, visibleSpinner: true}))
        // Listen verification
        firebase.firestore().collection('users').doc(firebase.auth().currentUser.uid)
        .onSnapshot(snapshot => {
          this.setState({verificated: snapshot.data().verificated})
          this.setState({'authListener': true});
        })
      } else {
        this.setState({user: null})
        this.setState({verificated: false})
        this.forceUpdate();
        this.setState({'authListener': true});
      }
    })
  }

  renderStacksConditional = () => {
    const isLoggedIn = this.state.user;
    const isVerified = this.state.verificated;
    
    if(this.state.authListener) {
      if(isLoggedIn && isVerified) {
        return (<HomeNavigateStacks />)
      }  else {
        if(isLoggedIn && !isVerified) {
          return (<Verification />)
        } 
      } 
      if(!isLoggedIn) {
        return (<SignInStack />)
      } 
    } else {
      return null
    }
    //SplashScreen TODO
    return null
    
  }

  render() {
    return this.renderStacksConditional()
    }
  }
  

