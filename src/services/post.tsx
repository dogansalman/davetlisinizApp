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
            approved: p.approved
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

// Approve post
export const approvePost = (eventId, postId) => {
  return firebase.firestore().collection('events').doc(eventId).collection('posts').doc(postId).update({
    'approved': true
  })
}

export const removePost = (eventId, postId) => {
  return firebase.firestore().collection('events').doc(eventId).collection('posts').doc(postId).delete();
}

/* Observe posts  */
export const observePosts = (eventDetail) => {
  console.log(eventDetail, "GET POSTSS")
  const current_user_id = firebase.auth().currentUser.uid;
  // If the current user is the owner of the event
  if(eventDetail.owner_user == current_user_id) {
    // Observing all posts
    return firebase.firestore().collection('events').doc(eventDetail.uid).collection('posts').withConverter(postConverter)
  } else {
    // Observing only approved posts
    return firebase.firestore().collection('events').doc(eventDetail.uid).collection('posts').orderBy('added').withConverter(postConverter).where('approved', '==', true);
  }
  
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