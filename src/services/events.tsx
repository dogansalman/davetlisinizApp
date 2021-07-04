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
            eventPersons: event.eventPersons.map(i => Object.assign({}, i)),
            owner_user: event.owner_user,
            cover_thumbnail: event.cover ?  event.cover_thumbnail : null,
            cover: event.cover
            }
            
  },
  fromFirestore: function(snapshot, options) {
    
    /* Burada veri derlenirken belki bir işlem yapabiliriz.  */
      const data = snapshot.data(options);
      return new EventModel(data.title,
        data.event_type, 
        data.description, 
        new Date(data.date.seconds * 1000), 
        data.cover, 
        data.cover_thumbnail,
        new Date(data.start_time.seconds * 1000),
        new Date(data.end_time.seconds * 1000),
        data.latlng,
        data.owner_user,
        data.eventPersons,
        snapshot.id,
        data.geoplace || null,
       )
     
  }
}

/* Remove event */
export const deleteEvent = (event_id) => {
  return firebase.default.firestore().collection('events').doc(event_id).delete();
}
/* Observing events */
export const observeEvents = () => {
  return firebase.default.firestore().collection('events').withConverter(eventConverter)
  .where('owner_user', '==', firebase.default.auth().currentUser.uid);
}

/* Get geoplace */
export const getEventGeoplace = async (event_id) => {
  const ref_ = await firebase.default.firestore().collection('events').doc(event_id).get();
  return ref_.data().geoplace
}

/* Observing events */
export const getInvitedEvents = async (invitedIdList) => {
  const events = [];
  for (let i = 0; i < invitedIdList.length; i++) {
    const e =  await (await firebase.default.firestore().collection('events').withConverter(eventConverter).doc(invitedIdList[i]).get()).data();
    if(e) events.push(e);
  }
  return events;
}
/* Get invitations in users document  */
export const getInvitedEventId = () => {
   return firebase.default.firestore().collection('users').doc(firebase.default.auth().currentUser.uid).collection('invitations');  
}

/* Observing invitations in event document */
export const getInvitations  = async (event_id) =>  {
  const invitations = [];
  const snapshot = firebase.default.firestore().collection(`events/${event_id}/invitations`).get();
  (await snapshot).docs.forEach(r => {
    invitations.push(r.data());
  });
  return invitations;
}

/* Get user events */
export const getEvents = async () => {
    const collection = [];
    const snapshot = firebase.default.firestore().collection('events').withConverter(eventConverter).where('owner_user', '==', firebase.default.auth().currentUser.uid).get();
    (await snapshot).docs.forEach(f => collection.push(f.data()))
    return collection;
}

/* Get event detail */
export const  getEvent = async (id) =>   {
  const eventDetail = await  firebase.default.firestore().collection('events').doc(id).withConverter(eventConverter).get();
  return  eventDetail.data();
}

/* Create or update event  */
export const createOrUpdateEvent = (event: EventModel) => {
  let doc;
  return new Promise((resolve, reject) => {

    if(event.uid) {
      doc = firebase.default.firestore().collection('events').doc(event.uid.toString());
    } else {
      doc = firebase.default.firestore().collection('events').doc();
    }

    doc.withConverter(eventConverter)
    .set(event, {merge: event.uid ? true : false})
    .then((r) => resolve(doc.id))
    .catch((er) => reject(er))
  })
}

/* Get event attendance */
export const getInvitedEventAttendances = async (eventId) => {
  const attendance = await firebase.default.firestore().collection(`users`).doc(firebase.default.auth().currentUser.uid).collection("invitations").doc(eventId).get();
  return attendance.data();
}

/* Get event attendanced user */
export const getAttendancedUsers = (eventId) => {
  return firebase.default.firestore().collection(`events`).doc(eventId).collection("attendances").where('attendance', '==', true)
}

/* Attendance to event */
export const attendanceToEvent = (eventId, user) => {
  const promises = [];
  promises.push( firebase.default.firestore().collection(`users/${firebase.default.auth().currentUser.uid}/invitations`).doc(eventId).update({
    attendance: true
  }))
  promises.push( firebase.default.firestore().collection('events').doc(eventId).collection('attendances').doc(firebase.default.auth().currentUser.uid).set({
    date: firebase.firestore.FieldValue.serverTimestamp(),
    attendance: true
  }))
  return Promise.all(promises)

}
/* Reject invitation  */
export const rejectEventInvitation = (eventId, userId) => {
  return firebase.default.firestore().collection('users').doc(userId).collection('invitations').doc(eventId).delete();
}

/* Get attendances  */
export const getAttendances = async (eventId) => {
  const attendance = await firebase.default.firestore().collection('events').doc(eventId).collection('attendances').get();
  const attendaceArr = [];
  attendance.docs.forEach(a => {
    attendaceArr.push(a.data());
  })
  return attendaceArr
}

/* Add invitation  */
export const addInvitation = (event_id, contacts, auth_user_phone) => {

    

    const contactRef = firebase.default.firestore().collection(`events`).doc(event_id).collection("invitations");
    
    if(contacts) {
      var contactPromises = [];

      /// Convert contact data
      let contactList = contacts.map((el) => {
        let numb = el.phone.replace(/[^0-9&]/g,'').trim();
        
        
        // phone number lenght is not valid
        if(numb.length < 10) return;

        numb = numb.slice(-10);

        // If invited phone number equals to current user phone
        if(auth_user_phone == numb) return;
        
        let o = Object.assign({}, {
          "gsm": numb,
          "sended": false,
          "fullname": el.name,
          "invitated_date": firebase.default.firestore.Timestamp.now().toDate()
        });

        return o
      });

      contactList.forEach(f => {
        if(!f) return;
        const p =  contactRef.doc(f.gsm).set(f);
        contactPromises.push(p);
      });

      // TODO loader
      return Promise.all(contactPromises);
    }
}

/* Get public user in geoplace */
export const getPublicUser = async (province, district) => {
  const publicUser = [];
  const snapshot = firebase.default.firestore().collection(`public/${province}/${district}`).get();

  const snaps = (await snapshot).docs;
  for (let i = 0; i < snaps.length; i++) {
    const user = snaps[i].data();
    const id = snaps[i].id;
    const user_detail = (await firebase.default.firestore().collection('users').doc(id).get()).data();
    if(user_detail.public_to_invitation) {
      publicUser.push(Object.assign(user, {'id': id}))
    }
  }
 
   return publicUser;

}

