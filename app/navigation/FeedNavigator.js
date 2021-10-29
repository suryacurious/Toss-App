import { createStackNavigator } from "@react-navigation/stack";
import React from "react";
import DashboardScreen from "../screens/DashboardScreen";

const Stack = createStackNavigator();

const FeedNavigator = () => (
  <Stack.Navigator mode="modal" screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Dashboard" component={DashboardScreen} />
  </Stack.Navigator>
);

export default FeedNavigator;
