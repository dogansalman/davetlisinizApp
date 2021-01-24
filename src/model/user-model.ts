/* User Model

*/
export class userModel {
  constructor(
    public firstname: string = '',
    public lastname: string = '',
    public photo: string = '',
    public email: string = '',
    public phone: string = '',
    public verificated: Boolean = false,
    public uid: string = '',
    public public_to_invitation: boolean = false,
    public getFullName = () => {
      return firstname + " " + lastname;
    }
    ) { }
}


