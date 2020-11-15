import * as firebase from 'firebase';
import {EventModel} from '../model/event-model'

// Documentation  
// https://cloud.google.com/firestore/docs/manage-data/add-data

const eventConverter = {
  toFirestore: function(event) {
    return {
            title: event.title,
            description: event.description,
            start_time: event.start_time,
            end_time: event.end_time,
            date: event.date,
            event_type: event.event_type,
            latlng: Object.assign({}, event.latlng),
            eventPersons: event.eventPersons.map(i => Object.assign({}, i))
            }
            
  },
  fromFirestore: function(snapshot, options){
      const data = snapshot.data(options);
      return new EventModel(data.title, data.description, null, null, null, null, null)
  }
}
export default class EventService {
  /* Create Event  */
  createEvent = (event: EventModel): any => {
    return new Promise((resolve, reject) => {
      const doc = firebase.firestore().collection('events').doc();
      doc.withConverter(eventConverter)
      .set(event).then((r) => resolve(doc.id)).catch((er) => reject(er))
    })
    
  }
}
