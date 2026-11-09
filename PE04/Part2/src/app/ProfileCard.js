import React from 'react';
import { Image, StyleSheet, Text, TouchableHighlight, View } from 'react-native';

// One profile card. When showThumbnail is true the card is drawn at half size.
const ProfileCard = ({ image, name, occupation, description, onPress, showThumbnail }) => (
  <View style={showThumbnail ? styles.thumbnailSlot : styles.fullSlot}>
    <TouchableHighlight
      onPress={onPress}
      underlayColor="transparent"
      style={showThumbnail ? styles.cardThumbnail : null}>
      <View style={styles.cardContainer}>
        <View style={styles.cardImageContainer}>
          <Image style={styles.cardImage} source={image} />
        </View>
        <View>
          <Text style={styles.cardName}>{name}</Text>
        </View>
        <View style={styles.cardOccupationContainer}>
          <Text style={styles.cardOccupation}>{occupation}</Text>
        </View>
        <View>
          <Text style={styles.cardDescription}>{description}</Text>
        </View>
      </View>
    </TouchableHighlight>
  </View>
);

const profileCardColor = 'dodgerblue';

const styles = StyleSheet.create({
  // Each card sits in a slot; a thumbnail slot is half the card's size
  thumbnailSlot: {
    width: 150,
    height: 200,
    margin: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullSlot: {
    width: 300,
    height: 400,
    margin: 10,
  },
  cardThumbnail: {
    transform: [{ scale: 0.5 }],
  },
  cardContainer: {
    alignItems: 'center',
    borderColor: 'black',
    borderWidth: 3,
    borderStyle: 'solid',
    borderRadius: 20,
    backgroundColor: profileCardColor,
    width: 300,
    height: 400,
    shadowColor: 'black',
    shadowOffset: { height: 10, width: 0 },
    shadowOpacity: 1,
    shadowRadius: 10,
  },
  cardImageContainer: {
    alignItems: 'center',
    backgroundColor: 'white',
    borderWidth: 3,
    borderColor: 'black',
    width: 120,
    height: 120,
    borderRadius: 60,
    marginTop: 30,
    paddingTop: 15,
    shadowColor: 'black',
    shadowOffset: { height: 10, width: 0 },
    shadowOpacity: 1,
    shadowRadius: 10,
  },
  cardImage: {
    width: 80,
    height: 80,
  },
  cardName: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 24,
    marginTop: 30,
    textShadowColor: 'black',
    textShadowOffset: { height: 2, width: 2 },
    textShadowRadius: 3,
  },
  cardOccupationContainer: {
    borderColor: 'black',
    borderBottomWidth: 3,
  },
  cardOccupation: {
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 10,
  },
  cardDescription: {
    fontStyle: 'italic',
    marginTop: 10,
    marginRight: 40,
    marginLeft: 40,
    marginBottom: 10,
  },
});

export default ProfileCard;
