import React, {useContext} from "react";
import {
  StyleSheet,
  Pressable,
  SafeAreaView,
  View,
  Alert,
  Text,
  TouchableOpacity
} from "react-native";
import * as Sharing from 'expo-sharing';
import { showToastr } from '../../../services/toastr';
import { downloadFromUrl, downloadToTemp} from '../../../services/storage';
import { ShareIcon, DownloadOutlineIcon, TrashIcon } from '../../../components/icons';
type Props = {
  post: any;
  allow_delete?: boolean;
  event_id?: String;
  onRequestClose: () => void;
};
import { LoaderContext } from "../../../components/loader-context";
import { removePost } from '../../../services/post';

const HIT_SLOP = { top: 16, left: 16, bottom: 16, right: 16 };

const ImageHeader = ({ allow_delete, post, event_id, onRequestClose }: Props) => {
  
  const {setVisible} = useContext(LoaderContext)

  const onShare = async (url) => {
    setVisible(true)
    try {
      const uri = await downloadToTemp(url)
      setVisible(false)
      Sharing.shareAsync(uri) 
    } catch (error) {
      setVisible(false)
      showToastr('Kaynağa erişilemedi.', 'error')
    }
  }

  const postRemoveConfirm = (post) => {
    Alert.alert("Onay", "Gönderi yayından kaldırılacak onaylıyor musunuz ?", [
      {
        text: "Hayır",
        onPress: () => null,
        style: "cancel"
      },
      {
        text: "Evet",
        onPress: () => {
          setVisible(true);
          removePost(event_id, post.uid).then(() => {
            setVisible(false);
            onRequestClose();
            showToastr("Gönderi kaldırıldı.", 'success');
          }).catch((err) => showToastr("Üzgünüm bir sorun oluştu.", 'error'))
        },
        style: "cancel"
      }
    ]);
  }

  const downloadPost = (url) => {
    onRequestClose();
    downloadFromUrl(url)
  }


  
  
  return (
    <SafeAreaView style={styles.root}>
      <View style={styles.container}>
        <View style={{flexDirection:'row', alignContent:'flex-start', alignItems:'flex-start', alignSelf:'flex-start'}}>
          <Pressable onPress={() => onShare(post.photo)}  style={({ pressed }) => [{opacity: pressed ? .7 : 1}, styles.closeButton]}>
              <View style={{height:30, width:30}}>
                <ShareIcon fill={'#fff'} width={22} height={22}></ShareIcon>
              </View>
            </Pressable>
          <Pressable onPress={() => downloadPost(post.photo)} style={({ pressed }) => [{opacity: pressed ? .7 : 1}, styles.closeButton]}>
            <View style={{height:30, width:30}}>
              <DownloadOutlineIcon fill={'#fff'} width={22} height={22}></DownloadOutlineIcon>
            </View>
          </Pressable>
          { allow_delete && <Pressable onPress={() => postRemoveConfirm(post)} style={({ pressed }) => [{opacity: pressed ? .7 : 1}, styles.closeButton]}>
            <View style={{height:30, width:30}}>
              <TrashIcon fill={'#fff'} width={22} height={22}></TrashIcon>
            </View>
          </Pressable>}      
        </View>
  
        <View>
          <TouchableOpacity style={styles.closeButton} onPress={onRequestClose} hitSlop={HIT_SLOP}>
            <Text style={styles.closeText}>✕</Text>
          </TouchableOpacity>
        </View>
        
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  root: {
    backgroundColor: "#00000077"
  },
  container: {
    flex: 1,
    padding: 8,
    flexDirection: "row",
    justifyContent: "space-between"
  },
  space: {
    width: 45,
    height: 45
  },
  closeButton: {
    width: 45,
    height: 45,
    alignItems: "stretch",
    justifyContent: "space-evenly"
  },
  closeText: {
    lineHeight: 25,
    fontSize: 25,
    paddingTop: 2,
    includeFontPadding: false,
    color: "#FFF"
  },
  text: {
    maxWidth: 240,
    marginTop: 12,
    flex: 1,
    flexWrap: "wrap",
    textAlign: "center",
    fontSize: 17,
    lineHeight: 17,
    color: "#FFF"
  }
});

export default ImageHeader;