import * as BackgroundFetch from 'expo-background-fetch';
import * as TaskManager from 'expo-task-manager';
import * as Notifications from 'expo-notifications';

const BACKGROUND_FETCH_TASK = 'background-fetch';


const notif = async (text, time) => {
  
  let lol = await Notifications.scheduleNotificationAsync({
    content: {
      title: "Happy Birthday ",
      body: text,
      categoryIdentifier: "birthday",
    },
    trigger: {
      seconds: time,
    },
  });

  let action = [
    {
      identifier: "Done",
      buttonTitle: "Done",
      options: {
        // isAuthenticationRequired?: boolean,
        opensAppToForeground: false,
      },
    },
  ];

  let bob = await Notifications.setNotificationCategoryAsync(
    "birthday",
    action
  );
  return lol;
};


const DefineTask = () => {
    // Prepare the notification channel
    // Notifications.setNotificationChannelAsync('new-emails', {
    //     name: 'E-mail notifications',
    //     importance: Notifications.AndroidImportance.HIGH,
    //     sound: 'email-sound.wav', // <- for Android 8.0+, see channelId property below
    // });


    TaskManager.defineTask(BACKGROUND_FETCH_TASK, async () => {
        const now = Date.now();
        console.log(`Got background fetch call at date: ${new Date(now).toISOString()}`);
      
        notif("deneme",1);
        // Notifications.scheduleNotificationAsync({
        //     content: {
        //       title: "You've got mail! ⏱️",
        //       body: 'Open the notification to read them all',
        //       sound: 'email-sound.wav', // <- for Android below 8.0
        //     },
        //     trigger: {
        //       seconds: 2,
        //       channelId: 'new-emails', // <- for Android 8.0+, see definition above
        //     },
        //   });

        // Be sure to return the successful result type!
        return BackgroundFetch.Result.NewData;
      });
}

export const  registerBackgroundFetchAsync = async () =>  {
    
    await DefineTask();

    return BackgroundFetch.registerTaskAsync(BACKGROUND_FETCH_TASK, {
      minimumInterval: 1, // 1 minutes
      stopOnTerminate: false, // android only,
      startOnBoot: true, // android only
    });
}

export const unregisterBackgroundFetchAsync = async () => {
    return BackgroundFetch.unregisterTaskAsync(BACKGROUND_FETCH_TASK);
}

// export const checkStatusAsync = async () => {
//     const status = await BackgroundFetch.getStatusAsync();
//     const isRegistered = await TaskManager.isTaskRegisteredAsync(BACKGROUND_FETCH_TASK);

//     if (isRegistered) {
//         await unregisterBackgroundFetchAsync();
//       } else {
//         await registerBackgroundFetchAsync();
//       }

// };





