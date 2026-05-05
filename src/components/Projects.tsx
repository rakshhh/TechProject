import React from 'react';
import {
  View,
  Text,
  ScrollView,
  ImageBackground,
  StyleSheet,
} from 'react-native';
import { projects } from '../data/data';

const Projects: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Our Projects</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {projects.map((item) => (
          <View key={item.id} style={styles.card}>
            <ImageBackground source={item.image} style={styles.image}>
              <View style={styles.overlay}>
                <Text style={styles.title}>{item.title}</Text>
              </View>
            </ImageBackground>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default Projects;

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
    paddingLeft: 20,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  card: {
    width: 220,
    height: 160,
    marginRight: 15,
    borderRadius: 15,
    overflow: 'hidden',
  },
  image: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  overlay: {
    backgroundColor: 'rgba(0,0,0,0.4)',
    padding: 10,
  },
  title: {
    color: '#fff',
    fontWeight: 'bold',
  },
});