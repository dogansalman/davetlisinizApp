/* Event Person Model

*/
export class EventPersonModel {
    constructor ( 
        public firstName: string = '',
        public lastName: string = '',
        public photo: string = '',
        public relative: string = '',
        public iban: string = '') {
        }

    get fullName(): string {
        return `${this.firstName} ${this.lastName}`;
    }
}
