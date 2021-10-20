import { DefaultTheme } from "@react-navigation/native";
import colors from "../config/colors";

// https://medium.com/@sidibemouhamed/add-dark-mode-to-your-react-native-app-1d81f75aa4fa#:~:text=Dark%20Mode%20was%20introduced%20in,app%20in%20a%20darker%20design.

export default { 
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.primary,
    background: colors.light,
  },
};
