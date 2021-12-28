import React from "react";
import {createStackNavigator} from "@react-navigation/stack";
import AccountScreen from "../screens/AccountScreen";
import TeamsResetPasswordScreen from "../screens/TeamsResetPasswordScreen";
import TeamsProtectPasswordScreen from "../screens/TeamsProtectPasswordScreen";
import ScreenTitle from "../components/ScreenTitle";
import CreateProjectScreen from "../screens/CreateProjectScreen";
import ViewProjectScreen from "../screens/ViewProjectScreen";
import AddProjectProgressScreen from "../screens/AddProjectProgressScreen";
import TestimonialsScreen from "../screens/TestimonialsScreen";
import DownloadAttendenceScreen from "../screens/DownloadAttendenceScreen";
import AddPurchaseScreen from "../screens/AddPurchaseScreen";
import ViewPurchaseScreen from "../screens/ViewPurchaseScreen";
import ViewEquipmentsScreen from "../screens/ViewEquipmentsScreen";
import EquipmentsUsageScreen from "../screens/EquipmentsUsageScreen";
import ReturnedEquipmentsScreen from "../screens/ReturnedEquipmentsScreen";
import ProjectEquipmentsScreen from "../screens/ProjectEquipmentsScreen";
import ManageUsersScreen from "../screens/ManageUsersScreen";
import FundsScreen from "../screens/FundsScreen";
import ControlPanelScreen from "../screens/ControlPanelScreen";
import UserProfileScreen from "../screens/UserProfileScreen";

const Stack = createStackNavigator();

const AccountNavigator = () => (
    <Stack.Navigator>
        <Stack.Screen
            name="Account"
            component={AccountScreen}
        />

        <Stack.Screen
            name="MyProfile"
            component={UserProfileScreen}
            options={{
                headerTitle: (props) => (
                    <ScreenTitle icon={"semantic-web"} title={"Profile"}/>
                ),
            }}
        />

        {/* Microsoft Teams */}

        <Stack.Screen
            name="TeamsResetPassword"
            component={TeamsResetPasswordScreen}
            options={{
                headerTitle: (props) => (
                    <ScreenTitle icon={"lock-reset"} title={"Password Reset"}/>
                ),
            }}
        />
        <Stack.Screen
            name="TeamsProtectPassword"
            component={TeamsProtectPasswordScreen}
            options={{
                headerTitle: (props) => (
                    <ScreenTitle icon={"safe"} title={"Account Protection"}/>
                ),
            }}
        />

        {/* Projects */}

        <Stack.Screen
            name="CreateProject"
            component={CreateProjectScreen}
            options={{
                headerTitle: (props) => (
                    <ScreenTitle icon={"flask-empty-plus"} title={"Create Project"}/>
                ),
            }}
        />

        <Stack.Screen
            name="ViewProject"
            component={ViewProjectScreen}
            options={{
                headerTitle: (props) => (
                    <ScreenTitle icon={"flask"} title={"View Project"}/>
                ),
            }}
        />

        <Stack.Screen
            name="AddProgress"
            component={AddProjectProgressScreen}
            options={{
                headerTitle: (props) => (
                    <ScreenTitle icon={"progress-clock"} title={"Add Progress"}/>
                ),
            }}
        />

        {/* Testimonials */}

        <Stack.Screen
            name="Testimonials"
            component={TestimonialsScreen}
            options={{
                headerTitle: (props) => (
                    <ScreenTitle icon={"ab-testing"} title={"Add a testimonial"}/>
                ),
            }}
        />

        {/* Org Zone */}
        <Stack.Screen
            name="DownloadAttendance"
            component={DownloadAttendenceScreen}
            options={{
                headerTitle: (props) => (
                    <ScreenTitle icon={"cloud-download"} title={"Download Attendance"}/>
                ),
            }}
        />

        <Stack.Screen
            name="ManageFunds"
            component={FundsScreen}
            options={{
                headerTitle: (props) => (
                    <ScreenTitle icon={"sack"} title={"Manage Funds"}/>
                ),
            }}
        />

        {/* Purchases */}
        <Stack.Screen
            name="AddPurchase"
            component={AddPurchaseScreen}
            options={{
                headerTitle: (props) => (
                    <ScreenTitle icon={"cart-arrow-down"} title={"Add Purchase"}/>
                ),
            }}
        />

        <Stack.Screen
            name="ViewPurchase"
            component={ViewPurchaseScreen}
            options={{
                headerTitle: (props) => (
                    <ScreenTitle icon={"cart-outline"} title={"View Purchases"}/>
                ),
            }}
        />

        {/* Inventory */}
        <Stack.Screen
            name="ViewEquipments"
            component={ViewEquipmentsScreen}
            options={{
                headerTitle: (props) => (
                    <ScreenTitle icon={"hammer-screwdriver"} title={"View equipments"}/>
                ),
            }}
        />

        <Stack.Screen
            name="EquipmentsUsage"
            component={EquipmentsUsageScreen}
            options={{
                headerTitle: (props) => (
                    <ScreenTitle icon={"hammer-screwdriver"} title={"Equipments usage"}/>
                ),
            }}
        />

        <Stack.Screen
            name="EquipmentsReturns"
            component={ReturnedEquipmentsScreen}
            options={{
                headerTitle: (props) => (
                    <ScreenTitle
                        icon={"hammer-screwdriver"}
                        title={"Equipments returned"}
                    />
                ),
            }}
        />

        <Stack.Screen
            name="ManageEquipments"
            component={ProjectEquipmentsScreen}
            options={{
                headerTitle: (props) => (
                    <ScreenTitle
                        icon={"hammer-screwdriver"}
                        title={"Manage Equipments"}
                    />
                ),
            }}
        />
        {/* Admin Zone */}
        <Stack.Screen
            name="ManageUsers"
            component={ManageUsersScreen}
            options={{
                headerTitle: (props) => (
                    <ScreenTitle icon={"account-multiple"} title={"Manage Users"}/>
                ),
            }}
        />

        <Stack.Screen
            name="ControlPanel"
            component={ControlPanelScreen}
            options={{
                headerTitle: (props) => (
                    <ScreenTitle
                        icon={"microsoft-xbox-controller"}
                        title={"Control Panel"}
                    />
                ),
            }}
        />
    </Stack.Navigator>
);

export default AccountNavigator;
