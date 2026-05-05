import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

const About: React.FC = () => {
  return (
    <View style={styles.container}>
      {/* Image */}
      <Image
        source={require('../../assets/images/about.jpg')}
        style={styles.image}
      />

      <Text style={styles.heading}>About Us</Text>

      <Text style={styles.subheading}>
        Creating Beautiful Spaces Since 2015
      </Text>

      <Text style={styles.text}>
        We are a passionate team of interior designers dedicated to transforming
        spaces into elegant and functional environments. Our designs combine
        modern aesthetics with comfort to create spaces that truly reflect your personality.
      </Text>

      <Text style={styles.text}>
        From residential homes to commercial projects, we focus on quality,
        creativity, and attention to detail. Every project we take on is crafted
        with precision and a deep understanding of client needs.
      </Text>

      <View style={styles.highlights}>
        <View style={styles.box}>
          <Text style={styles.number}>10+</Text>
          <Text style={styles.label}>Years Experience</Text>
        </View>

        <View style={styles.box}>
          <Text style={styles.number}>250+</Text>
          <Text style={styles.label}>Projects Done</Text>
        </View>

        <View style={styles.box}>
          <Text style={styles.number}>120+</Text>
          <Text style={styles.label}>Happy Clients</Text>
        </View>
      </View>
    </View>
  );
};

export default About;

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f8f8f8',
  },
  image: {
    height: 200,
    borderRadius: 10,
    marginBottom: 15,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  subheading: {
    fontSize: 16,
    color: '#777',
    marginBottom: 10,
  },
  text: {
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 10,
    color: '#444',
  },
  highlights: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  box: {
    alignItems: 'center',
  },
  number: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
  },
  label: {
    fontSize: 12,
    color: '#666',
  },
});