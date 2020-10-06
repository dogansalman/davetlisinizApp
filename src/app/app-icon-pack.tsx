import React from 'react';
import { Image, ImageRequireSource } from 'react-native';

/**
 * https://akveo.github.io/react-native-ui-kitten/docs/guides/icon-packages#3rd-party-icon-packages
 */
const IconProvider = (source: ImageRequireSource) => ({
  toReactElement: ({ animation, ...style }) => (
    <Image style={style} source={source}/>
  ),
});

export const AppIconsPack = {
  name: 'app',
  icons: {
    'wedding-icon': IconProvider(require('../assets/images/icons/bride.png')),
    'wedding-invitation': IconProvider(require('../assets/images/icons/wedding.png')),
    'birthday-invitation': IconProvider(require('../assets/images/icons/birthday.png')),
    'birthday-invitation-svg': IconProvider(require('../assets/images/icons/birthday.svg')),
    'job-invitation': IconProvider(require('../assets/images/icons/job.png')),
    'wedding-invitation-white': IconProvider(require('../assets/images/icons/wedding_white.png')),
    'birthday-invitation-white': IconProvider(require('../assets/images/icons/birthday_white.png')),
    'job-invitation-white': IconProvider(require('../assets/images/icons/job_white.png')),
  }
};
