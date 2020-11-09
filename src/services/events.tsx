import * as firebase from 'firebase';
import {EventModel} from '../model/event-model'

export default class EventService {

  /* Create Event  */
  createEvent = (event: any): any => {
    console.log(event)
    const _a = Object.assign({}, event);
   return firebase.firestore().doc<EventModel>(`events/`).set(event);
    //return firebase.firestore().collection('events').doc().set()
    //return firebase.firestore().collection(`events/${firebase.auth().currentUser.uid}`).doc().set(event);  
  }
}
