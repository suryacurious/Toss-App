import {MaterialCommunityIcons} from "@expo/vector-icons";
import {createBottomTabNavigator} from "@react-navigation/bottom-tabs";
import React from "react";
import AccountNavigator from "./AccountNavigator";
import FeedNavigator from "./FeedNavigator";
import useNotifications from "../hooks/useNotifications";
import settings from "../config/settings";

const Tab = createBottomTabNavigator();
const beta = settings.beta;

const AppNavigator = () => {
    useNotifications();
    return (
        <Tab.Navigator
            tabBarOptions={{
                keyboardHidesTabBar: true,
            }}
        >
            <Tab.Screen
                name="Feed"
                component={FeedNavigator}
                options={{
                    tabBarIcon: ({color, size}) => (
                        <MaterialCommunityIcons name="home" color={color} size={size}/>
                    ),
                }}
            />
            {/* <Tab.Screen
              name="ListingEdit"
              component={ListingEditScreen}
              options={({ navigation }) => ({
                tabBarButton: () => (
                  <NewListingButton
                    onPress={() => navigation.navigate(routes.LISTING_EDIT)}
                  />
                ),
              })}
            /> */}
            <Tab.Screen
                name="Account"
                component={AccountNavigator}
                options={{
                    tabBarIcon: ({color, size}) => (
                        <MaterialCommunityIcons name={beta ? "beta" : "account"} color={color} size={size}/>
                    ),
                }}
            />
        </Tab.Navigator>
    );
};

export default AppNavigator;
