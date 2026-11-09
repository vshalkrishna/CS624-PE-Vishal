import React, { Component } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import ProfileCard from './ProfileCard';

const userImage = require('../../assets/images/user.png');

// Six identical profiles, all starting as thumbnails
const data = Array(6).fill(null).map((item, index) => ({
  id: index,
  image: userImage,
  name: 'John Doe',
  occupation: 'React Native Developer',
  description:
    'John is a really great JavaScript developer. He loves using JS to build React Native applications for iOS and Android',
  showThumbnail: true,
}));

export default class App extends Component {
  constructor(props) {
    super(props);
    this.state = { data };
  }

  // Tapping a card switches it between thumbnail and full size
  handleProfileCardPress = (index) => {
    const updated = this.state.data.map((item, i) =>
      i === index ? { ...item, showThumbnail: !item.showThumbnail } : item,
    );
    this.setState({ data: updated });
  };

  render() {
    const list = this.state.data.map((item, index) => {
      const { image, name, occupation, description, showThumbnail } = item;
      return (
        <ProfileCard
          key={'card-' + index}
          image={image}
          name={name}
          occupation={occupation}
          description={description}
          onPress={() => this.handleProfileCardPress(index)}
          showThumbnail={showThumbnail}
        />
      );
    });

    return (
      <ScrollView>
        <View style={styles.container}>{list}</View>
      </ScrollView>
    );
  }
}

const styles = StyleSheet.create({
  // flexbox: lay the cards out in a row and wrap them onto new lines
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    paddingTop: 70,
  },
});
