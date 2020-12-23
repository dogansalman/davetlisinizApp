/* Event Invitation Model 

*/

export const InvitationConverter = {
    toFirestore: function(data) {
        if( data instanceof Array) {

            var result2 = data.map((el) => {
                var o = Object.assign({}, {
                    "gsm": el.phoneNumbers[0].number,
                    "sended": false,
                    "fullname": el.name,
                    "invitated_date": new Date()
                });
                return o
            })
            return result2
        } 
      return {
              gsm: data.phoneNumbers[0].number,
              sended: data.sended,
              fullname: data.name,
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
        public fullname: string = '',
        public sended: boolean = false,
        public invitated_date: Date = new Date()
    ) {}
}