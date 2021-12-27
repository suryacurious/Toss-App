import {useEffect} from "react";
import * as Notifications from 'expo-notifications';
import navigate from "../navigation/rootNavigation";
import users from "../api/users";
import usersApi from "../api/users";
import useState from "react-usestateref";
import Constants from "expo-constants";
import {Platform} from "react-native";

let useNotifications;
export default useNotifications = (notificationListener) => {
    const [currentUser, setcurrentUser, currentUserRef] = useState({});

    Notifications.setNotificationHandler({
        handleNotification: async () => ({
            shouldShowAlert: true,
            shouldPlaySound: true,
            shouldSetBadge: true,
        }),
    });

    useEffect(() => {
        getUserData().then(async () => {
            const token = await registerForPushNotificationsAsync();
            await addNotificationID(token);
        }).catch((err) => {
            console.error(err);
        });

        // Notifications.addNotificationReceivedListener(notification => console.log(notification));
        Notifications.addNotificationResponseReceivedListener(notification => {
            console.log("notification", notification, notificationListener);
            navigate.navigate('Account');
        });
    }, []);

    const getUserData = async () => {
        const result = await usersApi.myData();
        setcurrentUser(result.data);
    };
    //
    // const modifySubscription = (
    //     pushToken: string,
    //     isActive: boolean,
    //     setIsSubscribed: (isSubscribed: boolean) => void
    // ) =>
    //     firebaseApp
    //         .database()
    //         .ref(`subscriptions/${getSubscriptionKey(pushToken)}`)
    //         .set({active: isActive, token: pushToken})
    //         .then(() => setIsSubscribed(isActive));
    //
    //
    // const retrieveSubscription = (
    //     pushToken: string,
    //     setIsSubscribed: (isSubscribed: boolean) => void
    // ) =>
    //     firebaseApp
    //         .database()
    //         .ref(`subscriptions/${getSubscriptionKey(pushToken)}`)
    //         .once('value')
    //         .then((subscriptionSnapshot) => {
    //             const subscription = subscriptionSnapshot.val();
    //             setIsSubscribed(subscription && subscription.active);
    //         });
    //
    //  const testSubscription = (pushToken: string) =>
    //     fetch(`FIREBASE_FUNCTION_URL?token=${pushToken}`);
    //
    // const getSubscriptionKey = (expoPushToken) =>
    //     expoPushToken.split('[')[1].replace(/\]/g, '');

    const addNotificationID = async (value) => {
        console.log("Expo token =>", value.toString(), "Existing token => ", (currentUserRef.current?.notificationId));
        if (value.length && value.toString() !== currentUserRef.current?.notificationId) {
            await users.updateUser(
                JSON.stringify({
                    email: currentUserRef.current?.email,
                    notificationId: value,
                    active: currentUserRef.current?.active
                })
            );
        } else {
            console.log("Not a new notification token");
        }
    };

    const registerForPushNotificationsAsync = async () => {
        let token;
        if (Constants.isDevice) {
            const {status: existingStatus} = await Notifications.getPermissionsAsync();
            let finalStatus = existingStatus;
            if (existingStatus !== 'granted') {
                const {status} = await Notifications.requestPermissionsAsync();
                finalStatus = status;
            }
            if (finalStatus !== 'granted') {
                alert('Failed to register for push notification!');
                return;
            }
            token = (await Notifications.getExpoPushTokenAsync()).data;
            console.log(token);
        } else {
            alert('Must use physical device for Push Notifications');
        }

        if (Platform.OS === 'android') {
            await Notifications.setNotificationChannelAsync('default', {
                name: 'default',
                importance: Notifications.AndroidImportance.MAX,
                vibrationPattern: [0, 250, 250, 250],
                lightColor: '#FF231F7C',
            });
        }
        return token;
    };
};
