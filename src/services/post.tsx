import {Post} from '../model/post';
import * as firebase from 'firebase';

const postConverter = {
  toFirestore: function(p) {
    return {
            photo: p.photo,
            photo_thumb: p.photo_thumb,
            description: p.description,
            added: p.added,
            by: p.by,
            approved: false
            }
  },
  fromFirestore: function(snapshot, options) {
      const data = snapshot.data(options);
      return new Post(data.photo, data.photo_thumb, data.added, data.by, data.approved)
  }
}

/* Create post  */
export const createPost = (post: Post, eventUid) => {
  return new Promise((resolve, reject) => {
    const doc = firebase.firestore().collection('events').doc(eventUid).collection('posts').doc()
    doc.withConverter(postConverter)
    .set(post).then((r) => resolve(doc.id)).catch((er) => reject(er))
  })    
}


/* Get post  */
  export const observePosts = (eventUid) => {
    return firebase.firestore().collection('events').doc(eventUid).collection('posts').withConverter(postConverter);
  }