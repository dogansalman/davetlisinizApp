import * as firebase from 'firebase';

export class Post {

  
  constructor(
    public photo: string = '',
    public photo_thumb: string = '',
    public description: string = '',
    public added: any = firebase.firestore.FieldValue.serverTimestamp(),
    public by: string = firebase.auth().currentUser.uid,
    public approved: boolean = false,
    public uid: string = "",
    )
    {}

}
