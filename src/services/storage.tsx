import * as firebase from 'firebase';
import * as MediaLibrary from 'expo-media-library';
import * as FileSystem from 'expo-file-system';
import { showToastr } from "../services/toastr";

/* Generate uuidV4 */
export const uuidv4 = () => {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        var r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

/* Push storage file */
export const  uploadImage = async (uri, path) => {
    const response = await fetch(uri);
    const blob = await response.blob();
    var ref = firebase.default.storage().ref().child(`${path}/${uuidv4()}`);
    return ref.put(blob);
}

export const downloadFromUrl = async (url) => {

    const perm = await MediaLibrary.getPermissionsAsync();
    if(perm.status != 'granted') {
      const rePerm = await MediaLibrary.requestPermissionsAsync();
      if(rePerm.status != 'granted') return;
    }
    
    if (perm.status != 'granted') {
      return;
    }

    showToastr('İndiriliyor...', 'info', 'bottom')

    const uri =  url;
    const fileUri: string = `${FileSystem.documentDirectory}${'test.jpg'}`;
    const downloadedFile: FileSystem.FileSystemDownloadResult = await FileSystem.downloadAsync(uri, fileUri);
    showToastr('İndirme Tamamlandı.','success', 'bottom')

    if (downloadedFile.status != 200) {
      showToastr('İndirme Başarısız', 'error', 'bottom');
    }


    try {
      const asset = await MediaLibrary.createAssetAsync(downloadedFile.uri);
      const album = await MediaLibrary.getAlbumAsync('Download');
      if (album == null) {
        await MediaLibrary.createAlbumAsync('Download', asset, false);
      } else {
        await MediaLibrary.addAssetsToAlbumAsync([asset], album, false);
      }
    } catch (e) {
      showToastr('İndirme Başarısız', 'error', 'bottom');
    }

}

export const downloadToTemp = async (uri, ext = 'jpg') => {
    
  const downloadResumable = FileSystem.createDownloadResumable(
    uri,
    FileSystem.documentDirectory + uuidv4() + '.' +  ext,
    {}
  );

  try {
    const { uri } = await downloadResumable.downloadAsync();
    return uri;
  } catch (e) {
    showToastr('Kaynağa erişilemedi.', 'error')
  }
}
  