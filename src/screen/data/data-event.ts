import { ImageSourcePropType } from 'react-native';

export class Profile {

  constructor(readonly firstName: string,
              readonly lastName: string,
              readonly photo: ImageSourcePropType,
              readonly location: string,
              readonly description: string,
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
      'Tekirdağ/Çorlu',
      'Her yağmur bir gök bulur kendine, Her yeşil bir dal, Her deniz martı, Her doğacak güneş, Bir kuytu bulur kendine. Ben senden başka sen bulamam. Düğün Törenimizde bizimle beraber olmanızdan onur duyarız.',
      1500,
      86,
      116,
    );
  }

  static jenAustin(): Profile {
    return new Profile(
      'Mustafa',
      'Ulaş',
      require('../../assets/images/image-profile-2.jpg'),
      'Tokyo',
      'I\'m a Traveler. I\'m like listening to music, going to the cinema, walking with my friends, drawing pictures and traveling.',
      2500,
      172,
      25,
    );
  }

  static jenniferGreen(): Profile {
    return new Profile(
      'Sezgül',
      'Sezer',
      require('../../assets/images/image-profile-3.jpg'),
      'Germany',
      'Hi! My name is Jennifer. I’m 25 and I live in Berlin. I’m interested in computer science, music, sport and fantasy literature.',
      2500,
      172,
      25,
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
      'Plants',
    );
  }

  static travel1(): Post {
    return new Post(
      require('../../assets/images/wed1.jpg'),
      'Travel',
    );
  }

  static style1(): Post {
    return new Post(
      require('../../assets/images/wed2.jpg'),
      'Style',
    );
  }
}
