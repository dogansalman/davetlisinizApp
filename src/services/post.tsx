import {Post} from '../model/post';
import { format } from "date-fns";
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
      let formattedDate = "";
      if(data.added && data.added.seconds)  formattedDate = format(new Date(data.added.seconds * 1000), "dd.LL.yyyy");
      return new Post(data.photo, data.photo_thumb, data.description, formattedDate, data.by, data.approved, snapshot.id)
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


/* Observe posts  */
export const observePosts = (eventUid) => {
  return firebase.firestore().collection('events').doc(eventUid).collection('posts').withConverter(postConverter);
}

/* Get post */
export const getPosts = async (eventUid) => {
  const snapshot =  await firebase.firestore().collection('events').doc(eventUid).collection('posts').withConverter(postConverter).get()
  let posts = [];
  (await snapshot).docs.forEach(r => {
    posts.push(r.data());
  });
  return posts
}