import React from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableWithoutFeedback } from 'react-native';
import CenterMessage from '../components/CenterMessage';
import { colors } from '../theme';

// Detail screen for one country: lists its currencies and lets the user add more
export default class Country extends React.Component {
  state = {
    name: '',
    info: '',
  };

  onChangeText = (key, value) => {
    this.setState({ [key]: value });
  };

  addCurrency = () => {
    if (this.state.name === '' || this.state.info === '') return;
    const { country } = this.props.route.params;
    const currency = {
      name: this.state.name,
      info: this.state.info,
    };
    this.props.addCurrency(currency, country);
    this.setState({ name: '', info: '' });
  };

  render() {
    const { country } = this.props.route.params;
    // Read the latest copy from App state so new currencies show up right away
    const current = this.props.countries.find((c) => c.id === country.id) || country;
    return (
      <View style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={[!current.currencies.length && { flex: 1 }]}>
          <View style={[styles.currenciesContainer, !current.currencies.length && { flex: 1, justifyContent: 'center' }]}>
            {!current.currencies.length && <CenterMessage message="No currencies for this country!" />}
            {current.currencies.map((currency, index) => (
              <View key={index} style={styles.currencyContainer}>
                <Text style={styles.currencyName}>{currency.name}</Text>
                <Text style={styles.currencyInfo}>{currency.info}</Text>
              </View>
            ))}
          </View>
        </ScrollView>
        <TextInput
          onChangeText={(val) => this.onChangeText('name', val)}
          placeholder="Currency name"
          value={this.state.name}
          style={styles.input}
          placeholderTextColor="white"
        />
        <TextInput
          onChangeText={(val) => this.onChangeText('info', val)}
          placeholder="Currency info"
          value={this.state.info}
          style={[styles.input, styles.input2]}
          placeholderTextColor="white"
        />
        <View style={styles.buttonContainer}>
          <TouchableWithoutFeedback onPress={this.addCurrency}>
            <View style={styles.button}>
              <Text style={styles.buttonText}>Add Currency</Text>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  currenciesContainer: {
    paddingBottom: 104,
  },
  input: {
    height: 50,
    backgroundColor: colors.primary,
    color: 'white',
    paddingHorizontal: 8,
    position: 'absolute',
    width: '100%',
    bottom: 104,
    left: 0,
    borderTopWidth: 1,
    borderTopColor: 'white',
  },
  input2: {
    bottom: 52,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: '100%',
  },
  button: {
    height: 50,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: 'white',
  },
  buttonText: {
    color: 'white',
  },
  currencyContainer: {
    padding: 10,
    borderBottomColor: colors.primary,
    borderBottomWidth: 2,
  },
  currencyName: {
    fontSize: 20,
  },
  currencyInfo: {
    color: 'rgba(0, 0, 0, .5)',
  },
});
