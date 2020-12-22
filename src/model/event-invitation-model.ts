/* Event Invitation Model 

*/

export const InvitationConverter = {
    toFirestore: function(data) {
      return {
              gsm: data.gsm,
              sended: data.sended,
              invitated_date: data.invitated_date,
             } 
    },
    fromFirestore: function(snapshot, options) {
        const data = snapshot.data(options);
        return new EventInvitation(data.gsm, data.sended, data.invitated_date )
    }
}

export class EventInvitation {
    constructor(
        public gsm: string = '',
        public sended: boolean = false,
        public invitated_date: Date = new Date()
    ) {}
}