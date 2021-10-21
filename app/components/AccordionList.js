import * as React from "react";
import { List } from "react-native-paper";
import { StyleSheet, View, FlatList } from "react-native";
import { ListItem, ListItemSeparator } from "./lists";
import Icon from "./Icon";
import colors from "../config/colors";
import routes from "../navigation/routes";
import defaultStyles from "../config/styles";
import rootNavigation from "../navigation/rootNavigation";
import client from "../api/client";

function AccordionList({
  menuItems,
  nested = false,
  navigation,
  OtherComponents,
  props,
}) {
  const [expanded, setExpanded] = React.useState(true);

  const handlePress = () => setExpanded(!expanded);

  const preCheck = async (url) => {
    console.log("url", url);
    const result = await client.get(url);
    console.log("return", result.data?.type, typeof result.data?.type);
    return result.data?.type;
  };

  return (
    <>
      <FlatList
        listKey={`Accordion_${Math.random()}`}
        key={`Accordion_${Math.random()}`}
        data={menuItems}
        keyExtractor={(menuItem) => menuItem.title}
        ItemSeparatorComponent={ListItemSeparator}
        renderItem={({ item, idx }) => (
          <>
            <List.Accordion
              key={`${item.title}_${idx}`}
              id={idx}
              description={item.desc}
              title={item.title}
              style={nested === false ? defaultStyles.Section : styles.nested}
              onPress={
                item.navigate === true
                  ? item.preCheck
                    ? async () => {
                        (await preCheck(`${item.preCheck}`)) === "true"
                          ? navigation.navigate(`${item.action}`, {
                              initial: false,
                            })
                          : () => {
                              console.log("Not Permitted");
                            };
                      }
                    : () => {
                        navigation.navigate(`${item.action}`, {
                          initial: false,
                        });
                      }
                  : item.action
              }
              left={(props) => <List.Icon {...props} icon={item.icon.name} />}
            >
              {item.contents.flatMap((subItem, idx) =>
                subItem.nested === true ? (
                  <AccordionList
                    menuItems={[subItem]}
                    nested={true}
                    navigation={navigation}
                  />
                ) : (
                  <List.AccordionGroup key={idx}>
                    <List.Item
                      id={idx}
                      key={`${subItem.name}_${idx}`}
                      title={subItem.name}
                      style={defaultStyles.items}
                      left={(props) => (
                        <List.Icon {...props} icon={subItem.icon.name} />
                      )}
                      onPress={
                        subItem.navigate === true
                          ? subItem.preCheck
                            ? async () => {
                                (await preCheck(`${subItem.preCheck}`)) ===
                                "true"
                                  ? navigation.navigate(`${subItem.action}`, {
                                      initial: false,
                                    })
                                  : () => {
                                      console.log("Not Permitted");
                                    };
                              }
                            : () => {
                                navigation.navigate(`${subItem.action}`, {
                                  initial: false,
                                });
                              }
                          : subItem.action
                      }
                    />
                  </List.AccordionGroup>
                )
              )}
            </List.Accordion>
          </>
        )}
      />
    </>
  );
}

const styles = StyleSheet.create({
  nested: {
    paddingLeft: 20,
    backgroundColor: "transparent",
  },
});

export default AccordionList;
