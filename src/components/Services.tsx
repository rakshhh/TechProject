import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { services } from '../data/data';

const Services: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Our Services</Text>

      {services.map((item) => (
        <View key={item.id} style={styles.card}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.desc}>{item.desc}</Text>
        </View>
      ))}
    </View>
  );
};

export default Services;

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f8f8f8',
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
  },
  desc: {
    marginTop: 5,
    color: '#555',
    lineHeight: 20,
  },
});