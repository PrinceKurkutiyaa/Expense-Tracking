import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { Platform, View } from "react-native";

export default function TabLayout() {
  return (
    
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#1C1C26",
          borderTopWidth: 0,
          elevation: 0,
        },
        tabBarActiveTintColor: "#E1F05E",
        tabBarInactiveTintColor: "#8A8A9D",
        tabBarShowLabel: false,
        sceneStyle: { backgroundColor: "#12121A" },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "home" : "home-outline"}
              size={30}
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="add"
        options={{
          title: "Add",
          tabBarIcon: () => (
            <View
              style={{
                top: -25,
                backgroundColor: "#E1F05E",
                width: 70,
                height: 70,
                borderRadius: 50, 
                justifyContent: "center",
                alignItems: "center",
                borderWidth: 4, 
                borderColor: "#12121A",
                elevation: 5, 
              }}
            >
              <Ionicons name="add" size={40} color="#12121A" />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="stats"
        options={{
          title: "Statistics",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "bar-chart" : "bar-chart-outline"}
              size={30}
              color={color}
            />
          ),
        }}
      />
      
    </Tabs>
  );
}
