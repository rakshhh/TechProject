import React from 'react';
import { Text, StyleSheet, ImageBackground } from 'react-native';

const Banner: React.FC = () => {
  return (
    <ImageBackground
      source={require('../../assets/images/interior2.jpg')}
      style={styles.banner}
    >
      <Text style={styles.title}>Interior Design</Text>
    </ImageBackground>
  );
};

export default Banner;

const styles = StyleSheet.create({
  banner: {
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
});