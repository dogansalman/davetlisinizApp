/* Event Person Model */
import {uuidv4} from '../services/storage';

export class EventPersonModel {
    constructor ( 
        public firstName: string = '',
        public lastName: string = '',
        public photo: string = '',
        public description: string = '',
        public iban: string = '',
        public uid: string = uuidv4(),
        public photo_thumbnail: string = '',
        ) {
        }

    get fullName(): string {
        return `${this.firstName} ${this.lastName}`;
    }
}

