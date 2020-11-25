export class EventPersonModel {
    constructor ( 
        public firstName: string = '',
        public lastName: string = '',
        public photo: string = '',
        public iban: string = '',
        public relative: string = '') {
        }

    get fullName(): string {
        return `${this.firstName} ${this.lastName}`;
    }
}
