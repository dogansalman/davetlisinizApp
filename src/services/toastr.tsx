import Toast from 'react-native-toast-message'

class ToastrService {

 // show() {};

  
}

export const showToastr = (msg, type, position = 'bottom', visibilityTime = 3000 ): any => {
  Toast.show({
    type: type,
    position: position,
    text1: msg,
    visibilityTime: visibilityTime,
    autoHide: true,
    topOffset: 40,
    bottomOffset: 40,
  });
}

//export const showToastr = ToastrService.prototype.show;