import { ImageSourcePropType } from 'react-native';

export class Profile {

  constructor(readonly firstName: string,
              readonly lastName: string,
              readonly photo: ImageSourcePropType,
              readonly location: string,
              readonly followers: number,
              readonly following: number,
              readonly posts: number) {
  }

  get fullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }

  static helenKuper(): Profile {
    return new Profile(
      'Doğan',
      'Salman',
      require('../../assets/images/image-profile.png'),
      'Turkey/Tekirdağ',
      10,
      2,
      3,
    );
  }
}

export class Post {
  constructor(readonly photo: ImageSourcePropType,
              readonly category: string) {
  }

  static plant1(): Post {
    return new Post(
      require('../../assets/images/wedding_photo.jpg'),
      '@Kerem & Aslı Düğünü',
    );
  }

  static plant2(): Post {
    return new Post(
      require('../../assets/images/wedding_photo.jpg'),
      '@Kerem & Aslı Düğünü',
    );
  }

  static plant3(): Post {
    return new Post(
      require('../../assets/images/wedding_photo.jpg'),
      '@Kerem & Aslı Düğünü',
    );
  }

  static travel1(): Post {
    return new Post(
      require('../../assets/images/wedding_photo.jpg'),
      '@Ayşe & Ali Düğünü',
    );
  }

  static travel2(): Post {
    return new Post(
      require('../../assets/images/wedding_photo.jpg'),
      '@Ayşe & Ali Düğünü',
    );
  }

  static travel3(): Post {
    return new Post(
      require('../../assets/images/wedding_photo.jpg'),
      '@Ayşe & Ali Düğünü',
    );
  }

  static style1(): Post {
    return new Post(
      require('../../assets/images/wedding_photo.jpg'),
      '@Fatma & Mustafa Düğünü',
    );
  }

  static style2(): Post {
    return new Post(
      require('../../assets/images/wedding_photo.jpg'),
      '@Fatma & Mustafa Düğünü',
    );
  }

  static style3(): Post {
    return new Post(
      require('../../assets/images/wedding_photo.jpg'),
      '@Fatma & Mustafa Düğünü',
    );
  }
}
