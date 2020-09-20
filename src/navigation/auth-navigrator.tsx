import React from 'react'
import {HomeNavigateStacks} from './home-stack'
import SignInStack from './signin-stack'
import Verification from '../screen/verification';
import * as firebase from 'firebase'
import  * as firebaseConfig from '../../firebase-web-config.json';

export default class AuthNavigator extends React.Component {  

  constructor(props) {
    
    super(props);
    this.state = {
      user: null,
      verificated: false
    };
  }

  componentDidMount = () => {
 
    // Init firebase
    firebase.initializeApp(firebaseConfig);
   
    // Auth states
    firebase.auth().onAuthStateChanged(currentUser => {

      if(currentUser) {
        this.setState({user: currentUser})   
        this.setState(state => ({...state, visibleSpinner: true}))
        // Listen verification
        firebase.firestore().collection('users').doc(firebase.auth().currentUser.uid)
        .onSnapshot(snapshot => this.setState({verificated: snapshot.data().verificated}))
      } else {
        this.setState({user: null})
        this.setState({verificated: false})
        this.forceUpdate();
      }
    })
  }

  renderStacksConditional = () => {
    const isLoggedIn = this.state.user;
    const isVerified = this.state.verificated;
    if(isLoggedIn && isVerified) {
      return (<HomeNavigateStacks />)
    } 
    if(isLoggedIn && !isVerified) {
      return (<Verification />)
    } 
    if(!isLoggedIn) {
      return (<SignInStack />)
    } 
  }

  render() {
    return this.renderStacksConditional()
    }
  }
  

