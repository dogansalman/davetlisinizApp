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
      return new Post(data.photo, data.photo_thumb, data.added, data.by)
  }
}

/* Create event  */
export const createPost = (post: Post, event_uid) => {
  return new Promise((resolve, reject) => {
    const doc = firebase.firestore().collection('events').doc(event_uid).collection('posts').doc()
    doc.withConverter(postConverter)
    .set(post).then((r) => resolve(doc.id)).catch((er) => reject(er))
  })    
}