/* Event Model 

 */
import { EventPersonModel } from "./event-person-model";
import * as firebase from 'firebase';

class LatLng {
   constructor(
    public latitude: any = 39.030310,
    public longitude: any = 33.676938,
    public latitudeDelta: Number = 7,
    public longitudeDelta: Number = 7
   ) { }
}

class Geoplace {
    constructor(
     public province: string = "",
     public district: string = "",
     public formatted_address: string = "",
    ) { }
 }

export class EventModel {
    constructor(
        public title: string = '',
        public event_type: string = '',
        public description: string = '',
        public date: Date = new Date(),
        public cover: string = '',
        public cover_thumbnail = '',
        public start_time : Date = new Date(),
        public end_time: Date = new Date(),
        public latlng: LatLng = new LatLng(),
        public owner_user: String = firebase.auth().currentUser.uid,
        public eventPersons: EventPersonModel[] = [],
        public guests:[] = [],
        public uid: String = "",
        public geoplace: Geoplace = new Geoplace(),
        public getShortTitle = () => { return title.length > 30 ?  title.substring(0, 30) : title },
        public getShortDesc = () => { return description.length > 120 ?  description.substring(0, 120) : description }
    ) {  }
}
