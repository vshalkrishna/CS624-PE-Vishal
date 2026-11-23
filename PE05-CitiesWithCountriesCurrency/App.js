import React, { Component } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Cities from './src/Cities/Cities';
import City from './src/Cities/City';
import AddCity from './src/AddCity/AddCity';
import Countries from './src/Countries/Countries';
import AddCountry from './src/AddCountry/AddCountry';
import { colors } from './src/theme';

const Tab = createBottomTabNavigator();
const CitiesStack = createNativeStackNavigator();

// The Cities tab is a stack so a city can open its own detail screen
function CitiesStackScreen({ screenProps }) {
  return (
    <CitiesStack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: '#fff',
      }}>
      <CitiesStack.Screen name="Cities">
        {(props) => <Cities {...props} {...screenProps} />}
      </CitiesStack.Screen>
      <CitiesStack.Screen
        name="City"
        options={({ route }) => ({ title: route.params.city.city })}>
        {(props) => <City {...props} {...screenProps} />}
      </CitiesStack.Screen>
    </CitiesStack.Navigator>
  );
}

export default class App extends Component {
  state = {
    cities: [],
    countries: [],
  };

  addCity = (city) => {
    this.setState({ cities: [...this.state.cities, city] });
  };

  addLocation = (location, city) => {
    const cities = this.state.cities.map((c) =>
      c.id === city.id ? { ...c, locations: [...c.locations, location] } : c,
    );
    this.setState({ cities });
  };

  addCountry = (country) => {
    this.setState({ countries: [...this.state.countries, country] });
  };

  render() {
    const screenProps = {
      cities: this.state.cities,
      addCity: this.addCity,
      addLocation: this.addLocation,
      countries: this.state.countries,
      addCountry: this.addCountry,
    };

    return (
      <NavigationContainer>
        <Tab.Navigator screenOptions={{ tabBarActiveTintColor: colors.primary }}>
          <Tab.Screen name="CitiesNav" options={{ title: 'Cities', headerShown: false }}>
            {(props) => <CitiesStackScreen {...props} screenProps={screenProps} />}
          </Tab.Screen>
          <Tab.Screen name="AddCity">
            {(props) => <AddCity {...props} {...screenProps} />}
          </Tab.Screen>
          <Tab.Screen name="Countries">
            {(props) => <Countries {...props} {...screenProps} />}
          </Tab.Screen>
          <Tab.Screen name="AddCountry">
            {(props) => <AddCountry {...props} {...screenProps} />}
          </Tab.Screen>
        </Tab.Navigator>
      </NavigationContainer>
    );
  }
}
