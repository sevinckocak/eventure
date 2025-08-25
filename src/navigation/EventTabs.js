import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { FavEvents } from "../screens/FavEvents";
import { CreatedEvents } from "../screens/CreatedEvents";

const Tab = createMaterialTopTabNavigator();
export default function EventTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: { backgroundColor: "transparent", elevation: 0 },
        tabBarLabelStyle: {
          fontWeight: "bold",
          color: "#bcbcdac5",
          fontSize: 16,
        },
        tabBarIndicatorStyle: { backgroundColor: "#ffffffff" },
        lazy: true,
      }}
    >
      <Tab.Screen name="Favorites" component={FavEvents} />
      <Tab.Screen name="My Events" component={CreatedEvents} />
    </Tab.Navigator>
  );
}
