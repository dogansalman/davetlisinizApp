export class Post {

  constructor(
    public photo: string = '',
    public description: string = '',
    public added: Date = new Date(),
    public by: string = '',
    )
    {}

}
