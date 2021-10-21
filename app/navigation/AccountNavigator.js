import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import AccountScreen from "../screens/AccountScreen";
import MessagesScreen from "../screens/MessagesScreen";
import TeamsResetPasswordScreen from "../screens/TeamsResetPasswordScreen";
import TeamsProtectPasswordScreen from "../screens/TeamsProtectPasswordScreen";
import ScreenTitle from "../components/ScreenTitle";

const Stack = createStackNavigator();

const AccountNavigator = () => (
  <Stack.Navigator>
    <Stack.Screen name="Account" component={AccountScreen} />
    <Stack.Screen
      name="TeamsResetPassword"
      component={TeamsResetPasswordScreen}
      options={{
        headerTitle: (props) => (
          <ScreenTitle icon={"lock-reset"} title={"Password Reset"} />
        ),
      }}
    />
    <Stack.Screen
      name="TeamsProtectPassword"
      component={TeamsProtectPasswordScreen}
      options={{
        headerTitle: (props) => (
          <ScreenTitle icon={"safe"} title={"Account Protection"} />
        ),
      }}
    />
  </Stack.Navigator>
);

export default AccountNavigator;
