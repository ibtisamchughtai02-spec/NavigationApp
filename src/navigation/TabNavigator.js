import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialIcons';

// Import screen components
import HomeScreen from '../screens/HomeScreen';
import SearchScreen from '../screens/SearchScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';

// Create tab navigator instance
const Tab = createBottomTabNavigator();

// Define the tab bar icon function outside the component
const getTabBarIcon = (route) => ({ focused, color, size }) => {
  let iconName;
  // Choose icon based on which tab this is
  if (route.name === 'Home') {
    iconName = 'home';
  } else if (route.name === 'Search') {
    iconName = 'search';
  } else if (route.name === 'Profile') {
    iconName = 'person';
  } else if (route.name === 'Settings') {
    iconName = 'settings';
  }
  // Return the icon component
  return <Icon name={iconName} size={size} color={color} />;
};

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        // Configure icons for each tab
        tabBarIcon: getTabBarIcon(route),
        // Styling for active and inactive tabs
        tabBarActiveTintColor: '#3498db',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      {/* Define each tab and its screen */}
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Search" component={SearchScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
};

export default TabNavigator;