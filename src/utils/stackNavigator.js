import Home from "../screens/Home";
import Entypo from "@expo/vector-icons/Entypo";
import Profile from "../screens/Profile";
import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { createStackNavigator } from "@react-navigation/stack";
import { NavigationContainer } from "@react-navigation/native";
import { SignUp } from "../screens/SignUp";
import { SignIn } from "../screens/SignIn";
import EventDetail from "../screens/EventDetail";
import EventCreate from "../screens/EventCreate";
import Login from "../screens/Login";
import { UpdateEvent } from "../screens/UpdateEvents";
import { useUser } from "../context/UserContext";

const { createBottomTabNavigator } = require("@react-navigation/bottom-tabs");

const Tab = createBottomTabNavigator();
function BottomTabs() {
  const { user } = useUser();
  const isGuest = user?.role === "guest";
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: {
          backgroundColor: "rgba(6, 8, 37, 0.71)",
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          shadowOpacity: 0.4,
          shadowRadius: 4,
          elevation: 4,
          shadowOffset: {
            width: 0,
            height: -4,
          },
          borderTopWidth: 0,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          tabBarLabel: "Home",
          headerShown: false,
          tabBarLabelStyle: { color: "white" },
          tabBarIcon: ({ focused }) =>
            focused ? (
              <Entypo name="home" size={24} color="white" />
            ) : (
              <Entypo name="home" size={24} color="#040340" />
            ),
        }}
      />
      <Tab.Screen
        name="EventDetail"
        component={EventDetail}
        options={{
          tabBarLabel: "Event Detail",
          headerShown: false,
          tabBarLabelStyle: { color: "white" },
          tabBarIcon: ({ focused }) =>
            focused ? (
              <MaterialIcons name="event" size={24} color="white" />
            ) : (
              <MaterialIcons name="event" size={24} color="#040340" />
            ),
        }}
      />

      {!isGuest && (
        <>
          <Tab.Screen
            name="EventCreate"
            component={EventCreate}
            options={{
              tabBarLabel: "Event Create",
              headerShown: false,
              tabBarLabelStyle: { color: "white" },
              tabBarIcon: ({ focused }) =>
                focused ? (
                  <Ionicons name="create-sharp" size={24} color="white" />
                ) : (
                  <Ionicons name="create-sharp" size={24} color="#040340" />
                ),
            }}
          />

          <Tab.Screen
            name="Profile"
            component={Profile}
            options={{
              tabBarLabel: "Profile",
              headerShown: false,
              tabBarLabelStyle: { color: "white" },
              tabBarIcon: ({ focused }) =>
                focused ? (
                  <Ionicons name="person" size={24} color="white" />
                ) : (
                  <Ionicons name="person" size={24} color="#040340" />
                ),
            }}
          />
        </>
      )}
    </Tab.Navigator>
  );
}
const Stack = createStackNavigator();
function Navigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Login"
          component={Login}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Main"
          component={BottomTabs}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="SignUp"
          component={SignUp}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="SignIn"
          component={SignIn}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="UpdateEvent"
          component={UpdateEvent}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
export default Navigation;
