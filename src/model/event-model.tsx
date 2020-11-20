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
        public title: string = 'Selin ve Doğan Düğünümüze Davetlisiniz',
        public event_type: string = '',
        public description: string = 'Bu mutlu günümüzde eğer mümkünse sizleri aramızda görmekten mutluluk duyarız.',
        public date: Date = new Date(),
        public cover: string = '',
        public start_time : Date = new Date(),
        public end_time: Date = new Date(),
        public latlng: LatLng = new LatLng(),
        public eventPersons: EventPersonModel[] = [],
    ) {}
}
