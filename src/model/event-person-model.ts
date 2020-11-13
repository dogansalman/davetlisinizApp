export class EventPersonModel {
    constructor ( 
        public firstName: string = '',
        public lastName: string = '',
        public photo: string = null,
        public relative: string = '') {
        }

    get fullName(): string {
        return `${this.firstName} ${this.lastName}`;
    }
}
