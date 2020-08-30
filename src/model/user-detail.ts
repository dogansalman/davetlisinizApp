import { ImageSourcePropType } from 'react-native';
import * as firebase from 'firebase';

export class Profile {

  constructor(firstName: string,
              lastName: string,
              photo: ImageSourcePropType,
              email: string,
              phoneNumber: string,
              created_at: Date,
              last_login: Date,
              ) {
  }
  
  static jenniferGreen(): Profile {
    return new Profile(
      'Doğan',
      'Salman',
      require('../assets/images/image-profile.png'),
      'jen.green@gmail.com',
      '+90534 244 4444',
      null,
      null
    );
  }
}

export enum Gender {
  MALE = 'Male',
  FEMALE = 'Female',
}
