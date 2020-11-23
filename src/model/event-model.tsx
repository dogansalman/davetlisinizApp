import { EventPersonModel } from "./event-person-model";

class LatLng {
   constructor(
    public latitude: any = 39.030310,
    public longitude: any = 33.676938,
    public latitudeDelta: Number = 7,
    public longitudeDelta: Number = 7
   ) { }
}

export class EventModel {
    constructor(
        public title: string = '',
        public event_type: string = '',
        public description: string = '',
        public date: Date = new Date(),
        public cover: string = '',
        public start_time : Date = new Date(),
        public end_time: Date = new Date(),
        public latlng: LatLng = new LatLng(),
        public eventPersons: EventPersonModel[] = [],
    ) {}
}
