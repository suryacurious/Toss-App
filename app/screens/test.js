import React, { Component, useContext, useEffect, useState } from "react";
import { Button, List } from "react-native-paper";
import dayjs from "dayjs";
import {
  StyleSheet,
  Image,
  ToastAndroid,
  Text,
  View,
  FlatList,
  RefreshControl,
  ScrollView,
  Picker,
  TextInput,
  TouchableNativeFeedback,
} from "react-native";
import * as Yup from "yup";
import { ListItem, ListItemSeparator } from "../components/lists";
import {
  MaterialCommunityIcons,
  EvilIcons,
  Feather,
  Entypo,
} from "@expo/vector-icons";

import authApi from "../api/auth";
import Screen from "../components/Screen";
import {
  Form,
  FormField,
  SubmitButton,
  ErrorMessage,
} from "../components/forms";
import AuthContext from "../auth/context";
import useAuth from "../auth/useAuth";
import colors from "../config/colors";
import usersApi from "../api/users";
import ActivityIndicator from "../components/ActivityIndicator";
import useApi from "../hooks/useApi";
import client from "../api/client";
import apiUtil from "../utility/apiUtil";

function ViewProjectScreen({ navigation }) {
  const [refreshing, setRefreshing] = React.useState(false);
  const [selectProject, setselectProject] = React.useState({});
  const [allProjects, setallProjects] = React.useState([]);
  const [changeTeamLead, setchangeTeamLead] = React.useState(false);
  const [myProjects, setmyProjects] = React.useState([]);

  return <div></div>;
}

export default ViewProjectScreen;
