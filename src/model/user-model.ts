export class userModel {

  constructor(
    public firstname: string = '',
    public lastname: string = '',
    public photo: string = '',
    public email: string = '',
    public phone: string = '',
    public verificated: Boolean = false,
    public getImage = () => {
        if(photo) {
          return {uri: photo}
        }
        return require('../assets/images/profile-photo.jpg');
    },
    public getFullName = () => {
      return firstname + " " + lastname;
    }
    ) { }
}


