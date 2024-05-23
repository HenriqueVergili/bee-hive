import { useState, useEffect, useRef } from "react";
import { Text, View, Button, Platform } from "react-native";
import * as Device from "expo-device";
import * as Notifications from "expo-notifications";
import Constants from "expo-constants";

import {
  useNavigation,
  NavigationProp,
  StackActions,
} from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

// Can use this function below or use Expo's Push Notification Tool from: https://expo.dev/notifications
async function sendPushNotification(expoPushToken: string) {
  const message = {
    to: expoPushToken,
    sound: "default",
    title: "Original Title",
    body: "And here is the body!",
    data: { someData: "goes here" },
  };

  await fetch("https://exp.host/--/api/v2/push/send", {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Accept-encoding": "gzip, deflate",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(message),
  });
}

async function registerForPushNotificationsAsync() {
  let token;
  const storedToken = await AsyncStorage.getItem("pushToken");
  if (storedToken) return storedToken;

  if (Platform.OS === "android") {
    Notifications.setNotificationChannelAsync("default", {
      name: "default",
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: "#FF231F7C",
    });
  }

  if (Device.isDevice) {
    const { status: existingStatus } =
      await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== "granted") {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    if (finalStatus !== "granted") {
      console.log("Erro ao pegar código de notificação");
      return "";
    }
    token = await Notifications.getExpoPushTokenAsync({
      projectId: Constants?.expoConfig?.extra?.eas.projectId,
    });
  } else {
    console.log("Must use physical device for Push Notifications");
  }
  await AsyncStorage.setItem("pushToken", token?.data ?? "");
  return token?.data ?? "";
}

export default function Push() {
  const navigation = useNavigation<NavigationProp<Record<string, object>>>();
  const [expoPushToken, setExpoPushToken] = useState("");
  const [notification, setNotification] =
    useState<Notifications.Notification>();
  const notificationListener = useRef<Notifications.Subscription>();
  const responseListener = useRef<Notifications.Subscription>();

  useEffect(() => {
    console.log("Configurando listeners de notificação");
    try {
      registerForPushNotificationsAsync().then(async (token) => {
        setExpoPushToken(token);
        console.log(token, "expoPushToken");

        // const result = await backendClient
        //   ?.collection("users")
        //   .update(backendClient?.authStore.model?.id, {
        //     pushToken: token,
        //   }); salvar no banco de dados
      });
    } catch (error) {
      console.log("Erro ao pegar código de notificação", error);
      //   if (error instanceof ClientResponseError) { tratar erro
      //     if (error.status === 401 || error.status === 404) {
      //       navigation.dispatch(StackActions.replace("HomeError"));
      //     }
      //   }
    }

    notificationListener.current =
      Notifications.addNotificationReceivedListener((notification) => {
        setNotification(notification);
      });

    responseListener.current =
      Notifications.addNotificationResponseReceivedListener((response) => {
        console.log(
          "Dados da notificação recebida:",
          response.notification.request.content.data
        );
        const chatUser = response.notification.request.content.data.chatUser;
        const postId = response.notification.request.content.data.postId;

        if (chatUser) {
          navigation.navigate("chat", { receiver: JSON.parse(chatUser) });
        }

        if (postId) {
          navigation.navigate("GenericPost", { postId });
        }
      });

    return () => {
      Notifications.removeNotificationSubscription(
        notificationListener.current!
      );
      Notifications.removeNotificationSubscription(responseListener.current!);
    };
  }, []);

  return (
    <View
    //   style={{ flex: 1, alignItems: "center", justifyContent: "space-around" }}
    >
      {/* <Text>Your expo push token: {expoPushToken}</Text>
      <View style={{ alignItems: "center", justifyContent: "center" }}>
        <Text>
          Title: {notification && notification.request.content.title}{" "}
        </Text>
        <Text>Body: {notification && notification.request.content.body}</Text>
        <Text>
          Data:{" "}
          {notification && JSON.stringify(notification.request.content.data)}
        </Text>
      </View>
      <Button
        title="Press to Send Notification"
        onPress={async () => {
          await sendPushNotification(expoPushToken);
        }}
      /> */}
    </View>
  );
}
