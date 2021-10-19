import * as React from "react";
import { List } from "react-native-paper";
import { StyleSheet, View, FlatList } from "react-native";
import { ListItem, ListItemSeparator } from "./lists";
import Icon from "./Icon";
import colors from "../config/colors";
import routes from "../navigation/routes";
import defaultStyles from "../config/styles";
import Accordion from "./Accordion";

function AccordionList({ menuItems, OtherComponents, props }) {
  const [expanded, setExpanded] = React.useState(true);

  const handlePress = () => setExpanded(!expanded);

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
              style={defaultStyles.Section}
              onPress={item.action}
              left={(props) => <List.Icon {...props} icon={item.icon.name} />}
            >
              {item.contents.flatMap((subItem, idx) =>
                subItem.nested === true ? (
                  <Accordion menuItems={[subItem]} nested={true} />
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
                      onPress={subItem.action}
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

export default AccordionList;
