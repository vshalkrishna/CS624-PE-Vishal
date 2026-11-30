import React, { Component } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Cities from './src/Cities/Cities';
import City from './src/Cities/City';
import AddCity from './src/AddCity/AddCity';
import Countries from './src/Countries/Countries';
import Country from './src/Countries/Country';
import AddCountry from './src/AddCountry/AddCountry';
import { colors } from './src/theme';

const Tab = createBottomTabNavigator();
const CitiesStack = createNativeStackNavigator();
const CountriesStack = createNativeStackNavigator();

const stackOptions = {
  headerStyle: { backgroundColor: colors.primary },
  headerTintColor: '#fff',
};

// Cities tab: list of cities -> one city's locations
function CitiesStackScreen({ screenProps }) {
  return (
    <CitiesStack.Navigator screenOptions={stackOptions}>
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

// Countries tab: list of countries -> one country's currencies
function CountriesStackScreen({ screenProps }) {
  return (
    <CountriesStack.Navigator screenOptions={stackOptions}>
      <CountriesStack.Screen name="Countries">
        {(props) => <Countries {...props} {...screenProps} />}
      </CountriesStack.Screen>
      <CountriesStack.Screen name="Country">
        {(props) => <Country {...props} {...screenProps} />}
      </CountriesStack.Screen>
    </CountriesStack.Navigator>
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

  addCurrency = (currency, country) => {
    const countries = this.state.countries.map((c) =>
      c.id === country.id ? { ...c, currencies: [...c.currencies, currency] } : c,
    );
    this.setState({ countries });
  };

  render() {
    const screenProps = {
      cities: this.state.cities,
      addCity: this.addCity,
      addLocation: this.addLocation,
      countries: this.state.countries,
      addCountry: this.addCountry,
      addCurrency: this.addCurrency,
    };

    return (
      <NavigationContainer>
        <Tab.Navigator screenOptions={{ tabBarActiveTintColor: colors.primary }}>
          <Tab.Screen name="CitiesNav">
            {(props) => <CitiesStackScreen {...props} screenProps={screenProps} />}
          </Tab.Screen>
          <Tab.Screen name="AddCity">
            {(props) => <AddCity {...props} {...screenProps} />}
          </Tab.Screen>
          <Tab.Screen name="CountriesNav">
            {(props) => <CountriesStackScreen {...props} screenProps={screenProps} />}
          </Tab.Screen>
          <Tab.Screen name="AddCountry">
            {(props) => <AddCountry {...props} {...screenProps} />}
          </Tab.Screen>
        </Tab.Navigator>
      </NavigationContainer>
    );
  }
}
