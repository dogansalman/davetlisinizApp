import { ImageSourcePropType } from 'react-native';

export class Training {

  constructor(readonly title: string,
              readonly description: string,
              readonly photo: ImageSourcePropType,
              readonly time: number,
              readonly styx: number,
              readonly category: string) {

  }

  static basketball(): Training {
    return new Training(
      'Kerem & Aslı',
      'Bu mutlu günümüzde sizleri aramızda görmeyi çok isteriz.',
      require('../../assets/images/wedding_photo.jpg'),
      16,
      55,
      'davetlerim'
    );
  }

  static running(): Training {
    return new Training(
      'Leyla & Mecnun',
      'Bu mutlu günümüzü birlikte paylaşalım.',
      require('../../assets/images/wedding_photo.jpg'),
      2,
      55,
      'davetlerim'
    );
  }

  static workout(): Training {
    return new Training(
      'Adem & Havva',
      'Bu güzel günü beraber yaşayalım.',
      require('../../assets/images/wedding_photo.jpg'),
      16,
      55,
      'katilimlarim'
    );
  }
}
