import * as firebase from 'firebase';

export class Storage {

    /* Generate uuidV4 */
    uuidv4 = () => {
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
            var r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
    }
    /* Push storage file */
    uploadImage = async (uri, path) => {
        const response = await fetch(uri);
        const blob = await response.blob();
        var ref = firebase.storage().ref().child(`${path}/${this.uuidv4()}`);
        return ref.put(blob);
    }

}