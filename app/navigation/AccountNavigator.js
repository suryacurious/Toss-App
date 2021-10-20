import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import AccountScreen from "../screens/AccountScreen";
import MessagesScreen from "../screens/MessagesScreen";
import TeamsResetPasswordScreen from "../screens/TeamsResetPasswordScreen";

const Stack = createStackNavigator();

const AccountNavigator = () => (
  <Stack.Navigator>
    <Stack.Screen name="Account" component={AccountScreen} />
    <Stack.Screen
      name="TeamsResetPassword"
      component={TeamsResetPasswordScreen}
      options={{ title: "MS Reset Password" }}
    />
  </Stack.Navigator>
);

export default AccountNavigator;
